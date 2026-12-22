# Günlük görev 1: tasarla
slug: gorev-tasarimi
seviye: orta
bolum: Seviye projesi: günlük görev ve yaşayan köy
sure: 5
simge: written_book
ozet: Kod yazmadan önce iki soru: hangi bilgi nerede durur, görev hangi hallerde olabilir.
hedef: Üç derste bitecek bir görev sisteminin planını çizecek ve ilk parçasını yazacaksın.

Üç derslik bir proje başlıyor: oyuncu her gün `!gorev` yazar, 5 zombi öldürür, ödülünü alır. Ertesi gün görev yenilenir.

Acemi hemen `if` yazmaya başlar ve ikinci gün kaybolur. Usta önce iki liste yapar.

**Değişmeyenler (ayar tablosu):** hangi yaratık, kaç tane, ödül ne.

**Oyuncuya göre değişenler (state):**

| Sayfa | Ne tutar |
| --- | --- |
| `gunluk_gun` | Görevi hangi gün aldı |
| `gunluk_sayi` | Kaç tane öldürdü |
| `gunluk_odul` | Ödülünü aldı mı |

Hepsi `gunluk_` ile başlıyor: başka scriptlerin sayfalarıyla karışmasın.

## Hangisi state
Aşağıdakilerden hangisi oyuncunun **defterinde** durmalı?

```secenek
- [ ] Öldürülecek zombi sayısı: 5 :: Herkes için aynı ve değişmiyor. Bu bir ayar; deftere yazarsan yarın 10 yapmak için bütün oyuncuları tek tek düzeltmen gerekir.
- [x] Oyuncunun şu ana kadar öldürdüğü zombi sayısı :: Doğru. Oyuncudan oyuncuya ve andan ana değişiyor, script bitince de unutulmamalı.
- [ ] Ödülün adı :: Herkes için aynı, yani ayar.
```

## Görevi başlat
ortam: {"tetik": "sohbet", "mesaj": "!gorev", "defterGoster": true}
bravo: Üç sayfa açıldı. Bundan sonraki iki ders bu sayfaları okuyup değiştirecek.

```gorev
`basla(p)` deftere üç sayfa yazsın: `gunluk_gun` bugünün yazısı (`setString`), `gunluk_sayi` 0, `gunluk_odul` 0. Sonra `Yeni görev: 5 Zombi öldür` desin; sayı ve ad `GOREV` tablosundan gelsin.
```

```baslangic
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function basla(p)
{
    var defter = p.getStates();

}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message") || "").trim() !== "!gorev") return;

    c.cancel();
    basla(p);
}
```

```cozum
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function basla(p)
{
    var defter = p.getStates();

    defter.setString("gunluk_gun", bugun());
    defter.setNumber("gunluk_sayi", 0);
    defter.setNumber("gunluk_odul", 0);
    p.send("§6Yeni görev: §f" + GOREV.adet + " " + GOREV.ad + " öldür");
}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message") || "").trim() !== "!gorev") return;

    c.cancel();
    basla(p);
}
```

```ipucu
Yazı için `setString`, sayı için `setNumber`: `defter.setString("gunluk_gun", bugun());`
```

```ipucu
Mesaj: `"§6Yeni görev: §f" + GOREV.adet + " " + GOREV.ad + " öldür"`
```

```denetim
dene("Üç sayfa yazılıyor", function (d) {
  d.yaz("!gorev"); var s = d.oyuncu.getStates();
  d.olsun(s.getString("gunluk_gun") === d.fonk("bugun"), "gunluk_gun sayfasında \"" + s.getString("gunluk_gun") + "\" var, bugünün yazısı olmalı."); d.olsun(s.has("gunluk_sayi") && s.getNumber("gunluk_sayi") === 0, "gunluk_sayi 0 olarak yazılmadı."); d.olsun(s.has("gunluk_odul") && s.getNumber("gunluk_odul") === 0, "gunluk_odul 0 olarak yazılmadı.");
});
dene("Görev duyuruluyor", function (d, kod) { d.yaz("!gorev"); d.olsun(d.gordu("5 zombi oldur"), "Gelen mesaj: \"" + d.sonMesaj() + "\""); d.olsun(/GOREV\s*\.\s*adet/.test(kod.temiz) && /GOREV\s*\.\s*ad\b/.test(kod.temiz), "Sayı ve ad GOREV tablosundan okunmalı."); });
dene("Başka mesaj görevi başlatmıyor", function (d) { d.yaz("gorev ne"); d.olsun(!d.oyuncu.getStates().has("gunluk_gun"), "Sıradan bir mesaj görevi başlattı."); });
```

## Görevin durumu
ortam: {"tetik": "sohbet", "mesaj": "!gorev", "defterGoster": true}
bravo: Tek komut, dört hal. Her hal için oyuncu ne yapacağını biliyor.

Görev her an şu **dört halden** birindedir. Bunları baştan yazmak, unutulan durumu ortadan kaldırır:

1. Bugün hiç almamış: başlat.
2. Ödülünü almış: "yarın gel".
3. Sayıyı doldurmuş: "ödülün hazır".
4. Yolda: "Zombi: 3 / 5".

`durum(p)` bu dört halden hangisinde olduğunu tek kelimeyle söylesin. Mesajı seçmek `main`in işi.

```gorev
`durum(p)` sırasıyla `"yok"`, `"alindi"`, `"hazir"`, `"yolda"` cevaplarından birini versin.
```

```baslangic
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function durum(p)
{
    var defter = p.getStates();

    return "yok";
}

function basla(p)
{
    var defter = p.getStates();

    defter.setString("gunluk_gun", bugun());
    defter.setNumber("gunluk_sayi", 0);
    defter.setNumber("gunluk_odul", 0);
    p.send("§6Yeni görev: §f" + GOREV.adet + " " + GOREV.ad + " öldür");
}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message") || "").trim() !== "!gorev") return;

    c.cancel();

    var d = durum(p);

    if (d === "yok") basla(p);
    if (d === "alindi") p.send("§7Bugünkü görev bitti, yarın gel.");
    if (d === "hazir") p.send("§aÖdülün hazır!");
    if (d === "yolda") p.send("§e" + GOREV.ad + ": §f" + p.getStates().getNumber("gunluk_sayi") + " / " + GOREV.adet);
}
```

```cozum
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function durum(p)
{
    var defter = p.getStates();

    if (defter.getString("gunluk_gun") !== bugun()) return "yok";
    if (defter.getNumber("gunluk_odul") === 1) return "alindi";
    if (defter.getNumber("gunluk_sayi") >= GOREV.adet) return "hazir";

    return "yolda";
}

function basla(p)
{
    var defter = p.getStates();

    defter.setString("gunluk_gun", bugun());
    defter.setNumber("gunluk_sayi", 0);
    defter.setNumber("gunluk_odul", 0);
    p.send("§6Yeni görev: §f" + GOREV.adet + " " + GOREV.ad + " öldür");
}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message") || "").trim() !== "!gorev") return;

    c.cancel();

    var d = durum(p);

    if (d === "yok") basla(p);
    if (d === "alindi") p.send("§7Bugünkü görev bitti, yarın gel.");
    if (d === "hazir") p.send("§aÖdülün hazır!");
    if (d === "yolda") p.send("§e" + GOREV.ad + ": §f" + p.getStates().getNumber("gunluk_sayi") + " / " + GOREV.adet);
}
```

```ipucu
Üç `if ... return`, en altta `return "yolda";`. Hangisi önce gelirse o kazanır, o yüzden sıra önemli.
```

```ipucu
Bugün almış mı: `defter.getString("gunluk_gun") !== bugun()` ise "yok".
```

```denetim
function hazirla(d, sayi, odul, gun) { var s = d.oyuncu.getStates(); s.setString("gunluk_gun", gun || d.fonk("bugun")); s.setNumber("gunluk_sayi", sayi); s.setNumber("gunluk_odul", odul); return d.fonk("durum", d.oyuncu); }
dene("Hiç almamışsa yok", function (d) { var s = d.fonk("durum", d.oyuncu); d.olsun(s === "yok", "Boş defterde cevap \"" + s + "\" oldu."); });
dene("Yolda ve hazır", function (d) {
  var s = hazirla(d, 3, 0); d.olsun(s === "yolda", "3 zombi öldürmüşken cevap \"" + s + "\" oldu, yolda olmalıydı."); s = hazirla(d, 5, 0); d.olsun(s === "hazir", "5 zombi öldürmüşken cevap \"" + s + "\" oldu, hazir olmalıydı.");
});
dene("Ödül alındıysa alındı", function (d) { var s = hazirla(d, 5, 1); d.olsun(s === "alindi", "Ödül alınmışken cevap \"" + s + "\" oldu. Bu soruyu sayıdan önce sor."); });
dene("Dünkü görev sayılmıyor", function (d) { var s = hazirla(d, 5, 1, "2020-1-1"); d.olsun(s === "yok", "Defterde eski bir gün yazarken cevap \"" + s + "\" oldu, yok olmalıydı."); });
```

## Son

- Önce iki liste: değişmeyenler ayara, değişenler deftere.
- Sistemin hallerini baştan yaz; "unutulan durum" kalmaz.
- `durum` karar verir, `main` konuşur. Ayrı işler ayrı fonksiyonda.

Defterde sayfalar hazır ama sayı hiç artmıyor. Sıradaki ders: zombiyi öldüren kim?
