# Bekletme: 3 saniye sonra
slug: bekletme
seviye: kolay
bolum: Oyuna bağla
sure: 4
simge: clock
ozet: Gecikmeli mesaj ve sırayla konuşan karakter. Sunucuyu dondurmadan bekletmenin yolu.
hedef: Bir işi istediğin kadar sonraya bırakacak ve bunu sunucuyu dondurmadan yapacaksın.

Sunucu saniyede 20 kez tur atar. Her tura **tick** denir ve bir turda bütün oyuncular, yaratıklar ve scriptler sırayla işlenir. Bir script "3 saniye bekle" diye oyalanırsa sıra kimseye gelmez: oyun **herkes için** donar.

Bu yüzden Mappet'te beklenmez, **ileriye not bırakılır**: "60 tick sonra şunu yap". Script hemen biter, zamanı gelince sunucu işi çağırır.

## Üç saniye sonra
bravo: İki satır peş peşe yazılı ama aralarında üç saniye geçti.

```javascript
c.scheduleScript(40, function (c2)
{
    // bu satırlar 40 tick, yani 2 saniye sonra çalışır
});
```

- İlk bilgi tick sayısıdır: **20 tick = 1 saniye**.
- İkinci bilgi adı olmayan bir fonksiyondur: "zamanı gelince bunu yap".
- `c2`, o zaman gelecek yeni olay nesnesidir.

En sondaki `});` işaretine dikkat: `}` fonksiyonu, `)` ise `scheduleScript` parantezini kapatır.

```gorev
`BÖÖ!` mesajı hemen değil, **3 saniye sonra** gelsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("§7Birazdan bir şey olacak...");
    p.send("§dBÖÖ!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("§7Birazdan bir şey olacak...");

    c.scheduleScript(60, function (c2)
    {
        p.send("§dBÖÖ!");
    });
}
```

```ipucu
3 saniye kaç tick eder? 3 kere 20.
```

```ipucu
`BÖÖ!` satırını yukarıdaki kalıbın içine taşı ve 40 yerine doğru sayıyı yaz.
```

```denetim
dene("İlk mesaj hemen geliyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("birazdan"), "İlk mesaj gelmedi.");
  d.olsun(!d.gordu("boo"), "BÖÖ! beklemeden geldi. Onu scheduleScript içine al.");
});
dene("BÖÖ! üç saniye sonra geliyor", function (d) {
  d.calistir(); d.bekle(55);
  d.olsun(!d.gordu("boo"), "BÖÖ! erken geldi: 3 saniye 60 tick eder.");
  d.bekle(8);
  d.olsun(d.gordu("boo"), "63 tick geçti, BÖÖ! hâlâ gelmedi.");
});
```

## Sırayla konuşan bekçi
bravo: Her replik kendi zamanını bekliyor. Bütün ara sahneler böyle kurulur.

Birden çok iş bırakabilirsin. Sayılar **hepsi baştan** sayılır; "bir öncekinden sonra" demek değildir. Üç repliği 0, 2 ve 4,5 saniyede söyletmek için 0, 40 ve 90 yazılır.

Aynı satırları tekrar etmemek için bir yardımcı fonksiyon hazır: `soyle(c, ad, tick, yazi)`. Şimdilik beklemiyor, hepsini birden söylüyor.

```gorev
`soyle` fonksiyonu, yazıyı verilen `tick` kadar **sonra** göndersin.
```

```baslangic
function soyle(c, ad, tick, yazi)
{
    var p = c.getServer().getPlayer(ad);

    p.send("§6[Bekçi] §f" + yazi);
}

function main(c)
{
    var ad = String(c.getSubject().getName());

    soyle(c, ad, 0, "Dur bakalım!");
    soyle(c, ad, 40, "Bu kapıdan herkes geçemez.");
    soyle(c, ad, 90, "Neyse, geç. Ama kimseye söyleme.");
}
```

```cozum
function soyle(c, ad, tick, yazi)
{
    c.scheduleScript(tick, function (c2)
    {
        var p = c2.getServer().getPlayer(ad);

        p.send("§6[Bekçi] §f" + yazi);
    });
}

function main(c)
{
    var ad = String(c.getSubject().getName());

    soyle(c, ad, 0, "Dur bakalım!");
    soyle(c, ad, 40, "Bu kapıdan herkes geçemez.");
    soyle(c, ad, 90, "Neyse, geç. Ama kimseye söyleme.");
}
```

```ipucu
`soyle` fonksiyonunun içindeki iki satırı `c.scheduleScript(tick, function (c2) { ... });` içine al.
```

```ipucu
İçeride artık `c` değil `c2` var: `c2.getServer().getPlayer(ad)`.
```

```denetim
dene("Replikler 0, 2 ve 4,5 saniyede geliyor", function (d) {
  d.calistir(); d.bekle(5);
  d.olsun(d.sohbet().length === 1, "5 tick sonra " + d.sohbet().length + " replik söylenmişti, 1 olmalıydı.");
  d.bekle(30);
  d.olsun(d.sohbet().length === 1, "İkinci replik erken geldi: 40. tickte gelmeli.");
  d.bekle(10);
  d.olsun(d.sohbet().length === 2, "45 tick sonra " + d.sohbet().length + " replik söylenmişti, 2 olmalıydı.");
  d.bekle(35);
  d.olsun(d.sohbet().length === 2, "Üçüncü replik erken geldi: 90. tickte gelmeli. Sayılar hep baştan sayılır.");
  d.bekle(15);
  d.olsun(d.sohbet().length === 3, "95 tick sonra " + d.sohbet().length + " replik söylenmişti, 3 olmalıydı.");
});
dene("Sıra doğru", function (d) {
  d.calistir(); d.bekle(100);
  var l = d.sohbet().map(sade);
  d.olsun(l.length === 3 && l[0].indexOf("dur bakalim") >= 0 && l[1].indexOf("herkes gecemez") >= 0 && l[2].indexOf("kimseye soyleme") >= 0, "Gelen replikler: " + l.join(" | "));
});
```

## Bu arada çıktıysa
bravo: Zamanlanmış işin ilk satırı hep budur: hâlâ burada mı?

Üç saniye uzun bir süredir. Oyuncu bu arada sunucudan **çıkmış** olabilir. O zaman `getPlayer(ad)` boş cevap verir ve boş kutuya `send` demek hata verir.

Bu yüzden iki alışkanlık edin:

1. Dışarıda oyuncunun **adını** sakla, içeride onu adıyla **yeniden bul**.
2. Bulduktan sonra bekçi koy: `if (!o) return;`

```gorev
Oyuncu 3 saniye dolmadan çıkarsa hata çıkmasın. Çıkmazsa hediyesini alsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName());

    p.send("§7Hediyen hazırlanıyor...");

    c.scheduleScript(60, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        o.giveItem(mappet.createItem("minecraft:diamond", 1));
        o.send("§bİşte bir elmas!");
    });
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName());

    p.send("§7Hediyen hazırlanıyor...");

    c.scheduleScript(60, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (!o) return;

        o.giveItem(mappet.createItem("minecraft:diamond", 1));
        o.send("§bİşte bir elmas!");
    });
}
```

```ipucu
Tek satır eksik. `var o = ...` ile `o.giveItem` arasına.
```

```denetim
dene("Bekleyen oyuncu elmasını alıyor", function (d) {
  d.calistir(); d.bekle(65);
  d.olsun(d.esya("diamond") === 1, "65 tick sonra oyuncuda " + d.esya("diamond") + " elmas var.");
});
dene("Oyuncu çıkınca hata çıkmıyor", function (d) {
  d.calistir(); d.bekle(20); d.cik(); d.bekle(60);
});
```

## Donan sunucu
bravo: Aynı iş, kimseyi dondurmadan.

Aşağıdaki script internette "bekletme" diye karşına çıkabilir. `while` "doğru oldukça tekrarla" demektir: 2 saniye dolana kadar boş boş döner. O iki saniyede sunucuda **kimse kıpırdayamaz**.

Çalıştır; bu sayfa seni durduracak. Gerçek sunucu durdurmaz.

```gorev
`while` beklemesini kaldır, aynı işi `scheduleScript` ile yap: `Süre doldu.` 2 saniye sonra gelsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("§7Sayaç başladı.");

    var bitis = Date.now() + 2000;
    while (Date.now() < bitis) { }

    p.send("§aSüre doldu.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("§7Sayaç başladı.");

    c.scheduleScript(40, function (c2)
    {
        p.send("§aSüre doldu.");
    });
}
```

```ipucu
`var bitis` ve `while` satırlarını tamamen sil. Kalan son `p.send` satırını `scheduleScript` içine al.
```

```ipucu
2000 milisaniye = 2 saniye = 40 tick.
```

```denetim
dene("Sunucu donmuyor", function (d) { d.calistir(); d.olsun(d.gordu("sayac basladi"), "\"Sayaç başladı.\" gelmedi."); });
dene("\"Süre doldu.\" 2 saniye sonra geliyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("sure doldu"), "\"Süre doldu.\" beklemeden geldi.");
  d.bekle(36); d.olsun(!d.gordu("sure doldu"), "\"Süre doldu.\" erken geldi: 2 saniye 40 tick eder.");
  d.bekle(8); d.olsun(d.gordu("sure doldu"), "44 tick geçti, \"Süre doldu.\" hâlâ gelmedi.");
});
```

## Kendini sına
Bir kapının **5 saniye sonra** kapanmasını istiyorsun. Hangisi doğru?

```secenek
- [ ] `c.scheduleScript(5, kapat);` :: 5 tick saniyenin dörtte biridir; kapı neredeyse hemen kapanır.
- [x] `c.scheduleScript(100, kapat);` :: Doğru: 5 saniye kere 20 tick. kapat adındaki fonksiyonu parantezsiz verdik, çünkü şimdi değil sonra çalışacak.
- [ ] `c.scheduleScript(100, kapat());` :: Fonksiyonun sonundaki parantez "şimdi çalıştır" demektir. Kapı hemen kapanır, not olarak da boş bir şey bırakılır.
```

## Son

- 20 tick bir saniyedir.
- Bekleme yok, ileriye not var: `c.scheduleScript(tick, fonksiyon)`.
- İçeride oyuncuyu adıyla yeniden bul, yoksa bitir.
- `while` ile beklemek herkesi dondurur.

Her saniye yeniden çalışan işler için küçük bir ayrıntı var; ihtiyacın olunca bak: [zamanlama kopya kâğıdı](kopya-kagidi/zamanlama.md).
