# İşi ticklere yay
slug: isi-ticklere-yay
seviye: zor
bolum: Performans
sure: 5
simge: brick
ozet: 10.000 bloğu tek tickte değiştirirsen sunucu donar. Dilim dilim değiştirirsen kimse fark etmez.
hedef: Büyük bir inşaatı küçük dilimlere bölecek ve aynı anda gelen iki isteği tek sıraya sokacaksın.

Bir evi tek seferde taşıyamazsın ama her gün bir koli götürürsen biter. Sunucuda da öyle: iş aynı iştir, yalnızca **tek bir tickin** üstüne yığılmaz.

Önceki derslerde işi azalttın. Bu dersteki iş azalmıyor; onu zamana yayıyorsun.

## Dilim dilim
bravo: Zemin bir animasyon gibi yayıldı ve sunucu hiç zorlanmadı.

`doldur` 12 × 12 zemini, 144 bloğu aynı tickte değiştiriyor. Yayarken nerede kaldığını bilmen gerekir. Bunun en kolay yolu tek bir sayaç `i`: satır `Math.floor(i / 12)`, sütun `i % 12`.

```gorev
Bir tickte en çok 24 blok değiştir. Bitmediyse kaldığın yerden devam etmek için bir sonraki ticke iş kur (`scheduleScript(0, ...)`). Bitince `Zemin hazır!` yaz.
```

```baslangic
var EN = 12,
    DILIM = 24;

function doldur(c, x, z, i)
{
    var w = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stone", 0);

    for (; i < EN * EN; i++)
    {
        w.setBlock(tas, x + i % EN, 63, z + Math.floor(i / EN));
    }

    c.getSubject().send("§aZemin hazır!");
}

function main(c)
{
    doldur(c, -6, -6, 0);
}
```

```cozum
var EN = 12,
    DILIM = 24;

function doldur(c, x, z, i)
{
    var w = c.getWorld(),
        tas = mappet.createBlockState("minecraft:stone", 0),
        son = Math.min(i + DILIM, EN * EN);

    for (; i < son; i++)
    {
        w.setBlock(tas, x + i % EN, 63, z + Math.floor(i / EN));
    }

    if (i < EN * EN)
    {
        c.scheduleScript(0, function (c2) { doldur(c2, x, z, i); });
        return;
    }

    c.getSubject().send("§aZemin hazır!");
}

function main(c)
{
    doldur(c, -6, -6, 0);
}
```

```ipucu
Bu tickin sonu: `var son = Math.min(i + DILIM, EN * EN);` Döngü `i < son` olunca durur.
```

```ipucu
Döngüden sonra: `if (i < EN * EN) { c.scheduleScript(0, function (c2) { doldur(c2, x, z, i); }); return; }`
```

```denetim
dene("Bir tickte en çok 24 blok", function (d) { d.calistir(); d.bekle(40); var n = d.enCokBlok(); d.olsun(n <= 24, "Bir tickte " + n + " blok değişti."); });
dene("Zemin eksiksiz", function (d) { d.calistir(); d.bekle(40); var eksik = 0; for (var i = 0; i < 144; i++) if (d.blok(-6 + i % 12, 63, -6 + Math.floor(i / 12)) !== "stone") eksik++; d.olsun(!eksik, eksik + " blok taş olmadı."); d.olsun(d.sohbet().length === 1 && d.gordu("zemin hazir"), "\"Zemin hazır!\" bir kez, iş bitince yazmalı. Sohbette " + d.sohbet().length + " mesaj var."); });
dene("Haber iş bitince geliyor", function (d) { d.calistir(); d.olsun(!d.gordu("zemin hazir"), "Daha ilk tickte \"Zemin hazır!\" yazdı."); });
```

## Dilim ne kadar olsun?
10.000 blokluk bir arena 24'er blokla 417 tick, yani 21 saniye sürer. Oyuncular 5 saniyede bitsin istiyor. Ne yaparsın?

```secenek
- [ ] Hepsini tek tickte yaparım. :: 21 saniye yerine bir donma: herkesin ekranı durur, belki sunucu "Can't keep up" yazar.
- [x] Dilimi 100 yaparım ve oyunda ölçerim. :: Doğru. 10.000 / 100 = 100 tick, tam 5 saniye. Dilim boyu bir ayardır: sunucunda ölç, takılma başlamadan önceki değeri seç.
- [ ] Beş ayrı döngü başlatırım, her biri 24'er blok. :: Toplam yine tick başına 120 blok eder. Bütçe toplamla ilgilenir, kaç döngü olduğuyla değil.
```

## Tek kuyruk
bravo: İki istek, tek bütçe. Kaç kişi basarsa bassın tick başına yük aynı.

İki oyuncu aynı anda basarsa iki döngü başlar ve tick başına yük ikiye katlanır. On kişi basarsa on katı.

Çözüm bir **kuyruk**: istekler sıraya girer, tek işçi sıradakini yapar. `calisiyor` bayrağı ikinci işçinin doğmasını engeller.

```gorev
`isle(c)` her tickte kuyruktan en çok `DILIM` blok koysun. Kuyruk boşalınca `calisiyor` kutusunu `false` yapıp dursun, boşalmadıysa kendini bir sonraki ticke kursun.
```

```baslangic
var DILIM = 10,
    kuyruk = [],
    calisiyor = false;

function isle(c)
{
    var w = c.getWorld(),
        cam = mappet.createBlockState("minecraft:glass", 0);

    while (kuyruk.length)
    {
        var b = kuyruk.shift();

        w.setBlock(cam, b[0], b[1], b[2]);
    }

    calisiyor = false;
}

function ekle(c, x, z)
{
    for (var i = 0; i < 30; i++) kuyruk.push([x + i % 6, 64, z + Math.floor(i / 6)]);

    if (calisiyor) return;

    calisiyor = true;
    isle(c);
}

function main(c)
{
    ekle(c, -7, 2);
    ekle(c, 2, 2);
}
```

```cozum
var DILIM = 10,
    kuyruk = [],
    calisiyor = false;

function isle(c)
{
    var w = c.getWorld(),
        cam = mappet.createBlockState("minecraft:glass", 0);

    for (var i = 0; i < DILIM && kuyruk.length; i++)
    {
        var b = kuyruk.shift();

        w.setBlock(cam, b[0], b[1], b[2]);
    }

    if (kuyruk.length) c.scheduleScript(0, isle);
    else calisiyor = false;
}

function ekle(c, x, z)
{
    for (var i = 0; i < 30; i++) kuyruk.push([x + i % 6, 64, z + Math.floor(i / 6)]);

    if (calisiyor) return;

    calisiyor = true;
    isle(c);
}

function main(c)
{
    ekle(c, -7, 2);
    ekle(c, 2, 2);
}
```

```ipucu
Döngü iki şartla sürer: `for (var i = 0; i < DILIM && kuyruk.length; i++)`
```

```ipucu
Sonunda: `if (kuyruk.length) c.scheduleScript(0, isle); else calisiyor = false;`
```

```denetim
dene("Tick başına en çok 10 blok", function (d) { d.calistir(); d.bekle(30); d.olsun(d.enCokBlok() <= 10, "Bir tickte " + d.enCokBlok() + " blok kondu."); });
dene("İki istek de bitiyor", function (d) { d.calistir(); d.bekle(30); d.olsun(d.olay("blok").length === 60, "Toplam 60 blok konmalı, " + d.olay("blok").length + " kondu."); d.olsun(d.blok(-7, 64, 2) === "glass" && d.blok(7, 64, 6) === "glass", "İki duvardan biri eksik kaldı."); });
dene("Bitince yeniden başlayabiliyor", function (d) { d.calistir(); d.bekle(30); d.olsun(d.al("calisiyor") === false, "Kuyruk boşaldı ama calisiyor hâlâ true. Bir daha kimse iş başlatamaz."); d.temizle(); d.calistir(); d.bekle(30); d.olsun(d.olay("blok").length === 60, "İkinci kullanımda blok konmadı."); });
dene("Kuyrukta azıcık iş kalınca da bozulmuyor", function (d) { d.ata("DILIM", 7); d.calistir(); d.bekle(40); d.olsun(d.olay("blok").length === 60 && d.al("calisiyor") === false, "DILIM 7 iken 60 bloktan " + d.olay("blok").length + " tanesi kondu. Son turda kuyrukta 4 blok kalır; döngü kuyruk boşalınca da durmalı."); });
```

## Son

- Büyük iş = küçük dilim + nerede kaldığını bilen sayaç.
- Dilim boyunu ölçerek seç; ayar tablosuna koy.
- Aynı anda gelen istekler tek kuyruğa, tek işçiye.

İş yayılınca araya dünya girer: oyuncu çıkabilir, sunucu kapanabilir. Yarım kalan inşaatın zararı büyükse yaptığın dilimin numarasını deftere yaz ve açılışta oradan devam et.
