# Günlük görev 3: ödül ve yenilenme
slug: gorev-odulu
seviye: orta
bolum: Seviye projesi: günlük görev ve yaşayan köy
sure: 5
simge: golden_apple
ozet: Ödülü tam bir kez ver, ertesi gün görevi yenile. Sistem tamam.
hedef: Projeyi bitireceksin: ödül iki kez alınamayacak, görev her gün yenilenecek.

Planlama ve sayma tamam. Kalan iki iş en çok açık verilen yerdir: **ödülü bir kez vermek** ve **günü değiştirmek**.

İkisini de yanlış yapan sunucularda oyuncular bir gecede binlerce elmas toplar. Doğrusu birkaç satırdır, sırası doğru olmak şartıyla.

## Önce işaretle, sonra ver
ortam: {"defter": {"gunluk_gun": "2026-1-1", "gunluk_sayi": 5, "gunluk_odul": 0}, "defterGoster": true}
bravo: İşaret önce, ödül sonra. Bu sıra oyuncunun lehine değil, sunucunun lehine hata yapar.

Ödül verirken iki satır var: "verildi" diye **işaretle** ve eşyayı **ver**. Hangisi önce?

Araya bir hata girdiğini düşün. Önce verip sonra işaretlersen oyuncu ödülü almış ama işaret yok: tekrar tekrar alır. Önce işaretlersen en kötüsü bir ödül eksik kalır; onu yönetici elle verir. Biri açık, öteki şikâyet.

```gorev
`odulVer(p)`: ödül daha önce alındıysa `Ödülünü zaten aldın.` de. Sayı dolmadıysa `Görev bitmedi.` de. Yoksa önce `gunluk_odul` sayfasını 1 yap, sonra 3 elmas ver.
```

```baslangic
var GOREV = { ad: "Zombi", adet: 5, odul: "minecraft:diamond", odulAdet: 3 };

function odulVer(p)
{
    var defter = p.getStates();

    p.giveItem(mappet.createItem(GOREV.odul, GOREV.odulAdet));
    p.send("§aÖdülün verildi!");
}

function main(c)
{
    odulVer(c.getSubject());
}
```

```cozum
var GOREV = { ad: "Zombi", adet: 5, odul: "minecraft:diamond", odulAdet: 3 };

function odulVer(p)
{
    var defter = p.getStates();

    if (defter.getNumber("gunluk_odul") === 1)
    {
        p.send("§cÖdülünü zaten aldın.");
        return;
    }

    if (defter.getNumber("gunluk_sayi") < GOREV.adet)
    {
        p.send("§cGörev bitmedi.");
        return;
    }

    defter.setNumber("gunluk_odul", 1);
    p.giveItem(mappet.createItem(GOREV.odul, GOREV.odulAdet));
    p.send("§aÖdülün verildi!");
}

function main(c)
{
    odulVer(c.getSubject());
}
```

```ipucu
İki bekçi, sonra işaret, sonra ödül. Bekçilerin ikisi de `return` ile biter.
```

```denetim
dene("Ödül bir kez veriliyor", function (d) {
  d.calistir(); d.olsun(d.esya("diamond") === 3, "İlk çalıştırmada " + d.esya("diamond") + " elmas geldi, 3 olmalı."); d.calistir(); d.olsun(d.esya("diamond") === 3, "İkinci çalıştırmada elmas " + d.esya("diamond") + " oldu."); d.olsun(d.gordu("zaten aldin"), "İkinci denemede uyarı gelmedi.");
}, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 5, gunluk_odul: 0 } });
dene("Görev bitmediyse yok", function (d) { d.calistir(); d.olsun(!d.esya("diamond"), "4 zombiyle ödül verildi."); d.olsun(d.gordu("gorev bitmedi"), "Mesaj: \"" + d.sonMesaj() + "\""); }, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 4, gunluk_odul: 0 } });
dene("İşaret ödülden önce", function (d, kod) {
  var a = kod.temiz.search(/setNumber\(\s*["']gunluk_odul["']/), b = kod.temiz.indexOf("giveItem"); d.olsun(a >= 0 && a < b, "setNumber(\"gunluk_odul\", 1) satırı giveItem satırından önce gelmeli.");
});
```

## Gün değişti mi
ortam: {"defterGoster": true, "kontrol": ["gun"], "defter": {"gunluk_gun": "2026-1-1", "gunluk_sayi": 5, "gunluk_odul": 1}}
bravo: 24 saat saymadın, takvime baktın. Gece yarısı herkes için aynı anda yenilenir.

"24 saat geçti mi" diye sormak akla gelir ama oyuncuyu cezalandırır: dün akşam 9'da aldıysa bugün de 9'u beklemek zorundadır, her gün biraz daha geç. Doğru soru: **takvimde başka bir gün mü?**

Bunun için günü bir yazıya çeviririz: `2026-12-22`. İki yazı farklıysa gün değişmiştir. `getMonth()` ayları **0'dan** sayar, Aralık 11'dir; bu yüzden 1 eklenir.

```gorev
`yenile(p)` defterdeki gün bugünden farklıysa sayıyı ve ödül işaretini 0 yapsın, günü bugüne çevirsin ve `true` versin. Aynı gündeyse hiçbir şeye dokunmadan `false` versin.
```

```baslangic
function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function yenile(p)
{
    var defter = p.getStates();

    return false;
}

function main(c)
{
    var p = c.getSubject();

    p.send(yenile(p) ? "§6Yeni gün, yeni görev!" : "§7Bugünkü görevin sürüyor.");
}
```

```cozum
function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function yenile(p)
{
    var defter = p.getStates();

    if (defter.getString("gunluk_gun") === bugun()) return false;

    defter.setString("gunluk_gun", bugun());
    defter.setNumber("gunluk_sayi", 0);
    defter.setNumber("gunluk_odul", 0);

    return true;
}

function main(c)
{
    var p = c.getSubject();

    p.send(yenile(p) ? "§6Yeni gün, yeni görev!" : "§7Bugünkü görevin sürüyor.");
}
```

```ipucu
En üste bekçi: `if (defter.getString("gunluk_gun") === bugun()) return false;`
```

```denetim
dene("Eski gün yenileniyor", function (d) {
  var s = d.oyuncu.getStates(), y = d.fonk("yenile", d.oyuncu); d.olsun(y === true, "Eski günde cevap " + y + " oldu."); d.olsun(s.getNumber("gunluk_sayi") === 0 && s.getNumber("gunluk_odul") === 0 && s.getString("gunluk_gun") === d.fonk("bugun"), "Üç sayfanın üçü de yenilenmeli.");
}, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 5, gunluk_odul: 1 } });
dene("Aynı gün ikinci kez dokunmuyor", function (d) { d.fonk("yenile", d.oyuncu); d.oyuncu.getStates().setNumber("gunluk_sayi", 3); var y = d.fonk("yenile", d.oyuncu); d.olsun(y === false && d.oyuncu.getStates().getNumber("gunluk_sayi") === 3, "Aynı gün ikinci çağrıda ilerleme silindi."); });
dene("Ertesi gün yine yenileniyor", function (d) { d.fonk("yenile", d.oyuncu); d.gunAtla(1); d.olsun(d.fonk("yenile", d.oyuncu) === true, "Bir gün sonra yenilenmedi."); });
```

## Sistemin tamamı
ortam: {"tetik": "sohbet", "mesaj": "!gorev", "defterGoster": true, "kontrol": ["gun"], "defter": {"gunluk_gun": "2026-1-1", "gunluk_sayi": 5, "gunluk_odul": 1}}
bravo: Günlük görev sistemin çalışıyor: alınıyor, ilerliyor, ödüyor, yenileniyor.

Parçalar hazır, `!gorev` komutu hepsini doğru sırayla çağıracak:

1. `yenile(p)`: gün değiştiyse sıfırla ve duyur, bitir.
2. Sayı dolmuşsa ödülü vermeyi dene.
3. Yoksa ilerlemeyi göster.

```gorev
`main` içindeki üç adımı tamamla. Fonksiyonların hepsi yazılı, yalnızca çağırman gerekiyor.
```

```baslangic
var GOREV = { ad: "Zombi", adet: 5, odul: "minecraft:diamond", odulAdet: 3 };

function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function yenile(p)
{
    var defter = p.getStates();

    if (defter.getString("gunluk_gun") === bugun()) return false;

    defter.setString("gunluk_gun", bugun());
    defter.setNumber("gunluk_sayi", 0);
    defter.setNumber("gunluk_odul", 0);

    return true;
}

function odulVer(p)
{
    var defter = p.getStates();

    if (defter.getNumber("gunluk_odul") === 1)
    {
        p.send("§cÖdülünü zaten aldın.");
        return;
    }

    defter.setNumber("gunluk_odul", 1);
    p.giveItem(mappet.createItem(GOREV.odul, GOREV.odulAdet));
    p.send("§aÖdülün verildi!");
}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message") || "").trim() !== "!gorev") return;

    c.cancel();

    // 1. yenilendiyse "Yeni görev: 5 Zombi öldür" yaz ve bitir

    var sayi = p.getStates().getNumber("gunluk_sayi");

    // 2. sayı dolduysa ödülü ver ve bitir

    // 3. ilerlemeyi yaz: "Zombi: 3 / 5"
}
```

```cozum
var GOREV = { ad: "Zombi", adet: 5, odul: "minecraft:diamond", odulAdet: 3 };

function bugun()
{
    var t = new Date();

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function yenile(p)
{
    var defter = p.getStates();

    if (defter.getString("gunluk_gun") === bugun()) return false;

    defter.setString("gunluk_gun", bugun());
    defter.setNumber("gunluk_sayi", 0);
    defter.setNumber("gunluk_odul", 0);

    return true;
}

function odulVer(p)
{
    var defter = p.getStates();

    if (defter.getNumber("gunluk_odul") === 1)
    {
        p.send("§cÖdülünü zaten aldın.");
        return;
    }

    defter.setNumber("gunluk_odul", 1);
    p.giveItem(mappet.createItem(GOREV.odul, GOREV.odulAdet));
    p.send("§aÖdülün verildi!");
}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message") || "").trim() !== "!gorev") return;

    c.cancel();

    if (yenile(p))
    {
        p.send("§6Yeni görev: §f" + GOREV.adet + " " + GOREV.ad + " öldür");
        return;
    }

    var sayi = p.getStates().getNumber("gunluk_sayi");

    if (sayi >= GOREV.adet)
    {
        odulVer(p);
        return;
    }

    p.send("§e" + GOREV.ad + ": §f" + sayi + " / " + GOREV.adet);
}
```

```ipucu
`yenile` true ya da false verir, doğrudan sorulabilir: `if (yenile(p)) { ... return; }`
```

```ipucu
İkinci adım: `if (sayi >= GOREV.adet) { odulVer(p); return; }`
```

```denetim
dene("Yeni günde görev duyuruluyor", function (d) { d.yaz("!gorev"); d.olsun(d.gordu("5 zombi oldur"), "İlk !gorev yazınca \"" + d.sonMesaj() + "\" yazdı."); }, { defter: {} });
dene("Yoldayken ilerleme", function (d) { d.yaz("!gorev"); d.oyuncu.getStates().setNumber("gunluk_sayi", 3); d.temizle(); d.yaz("!gorev"); d.olsun(d.gordu("zombi: 3 / 5"), "3 zombiyle \"" + d.sonMesaj() + "\" yazdı."); }, { defter: {} });
dene("Dolunca ödül, sonra zaten aldın", function (d) {
  d.yaz("!gorev"); d.oyuncu.getStates().setNumber("gunluk_sayi", 5); d.yaz("!gorev"); d.olsun(d.esya("diamond") === 3, "Ödül gelmedi."); d.yaz("!gorev"); d.olsun(d.esya("diamond") === 3 && d.gordu("zaten aldin"), "Ödül ikinci kez verildi.");
}, { defter: {} });
dene("Ertesi gün baştan", function (d) { d.yaz("!gorev"); d.oyuncu.getStates().setNumber("gunluk_sayi", 5); d.yaz("!gorev"); d.gunAtla(1); d.temizle(); d.yaz("!gorev"); d.olsun(d.gordu("5 zombi oldur"), "Ertesi gün \"" + d.sonMesaj() + "\" yazdı."); }, { defter: {} });
dene("Dolmadan ödül yok", function (d) { d.yaz("!gorev"); d.oyuncu.getStates().setNumber("gunluk_sayi", 3); d.yaz("!gorev"); d.olsun(!d.esya("diamond"), "5 zombinin 3'ü ölmüşken " + d.esya("diamond") + " elmas geldi. Önce sayi >= GOREV.adet diye sor."); }, { defter: {} });
dene("Her yazışta tek cevap", function (d) { d.yaz("!gorev"); d.olsun(d.sohbet().length === 1, "Yeni görev duyurulurken " + d.sohbet().length + " satır yazıldı, bir tane olmalı. Duyurudan sonra return yaz."); d.oyuncu.getStates().setNumber("gunluk_sayi", 5); d.temizle(); d.yaz("!gorev"); d.olsun(d.sohbet().length === 1, "Ödül verilirken " + d.sohbet().length + " satır yazıldı, bir tane olmalı. odulVer(p) satırından sonra return yaz."); }, { defter: {} });
```

## Son

Bir oyuncunun bir gün boyunca kullanacağı, iki scriptten oluşan gerçek bir sistem kurdun:

- `!gorev` komutu: `player_chat` tetikleyicisi
- Zombi sayacı: `entity_death` tetikleyicisi

İkisi birbirini hiç tanımıyor, aynı **defter sayfalarını** okuyup yazıyorlar. Büyük sistemler böyle parçalanır.

Artık çalışan sistemler kurabiliyorsun. Orta seviyede tek iş kaldı: köy, NPC, diyalog, görev ve eşya aynı hikâyede buluşacak. Sıradaki ders seviyenin projesi, **Yaşayan köy**.
