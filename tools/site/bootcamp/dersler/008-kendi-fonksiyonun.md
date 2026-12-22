# Kendi fonksiyonunu yaz
slug: kendi-fonksiyonun
seviye: kolay
bolum: Kodun dili
sure: 4
simge: crafting_table
ozet: Aynı satırları tekrar yazmak yerine onlara bir ad ver, adıyla çağır.
hedef: Tekrar eden satırları kendi fonksiyonuna toplayacak, ona bilgi verecek ve ondan cevap alacaksın.

`send`, `setHp`, `getName`: hepsini birisi yazmış, biz adıyla çağırıyoruz. Kendi emirlerini de böyle yazabilirsin. Bir işi bir kez tarif eder, ad verirsin; sonra istediğin yerde tek satırla yaptırırsın. Buna **fonksiyon** denir.

Aslında baştan beri bir fonksiyon yazıyorsun: `main`.

## Hazır fonksiyonu çağır
bravo: Üç satırlık işi tek satırla yaptırdın.

Yandaki kodda `main`'in **üstünde** yeni bir fonksiyon var:

```javascript
function basari(p, yazi)
{
    p.sendActionBar("§a" + yazi);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);
}
```

Parantezdeki `p` ve `yazi` **argümandır**: iş yapılırken verilecek bilgiler. Çağırırken sırayla verirsin: önce oyuncu, sonra yazı.

Fonksiyon yazılı durduğu sürece hiçbir şey yapmaz. Ancak **adıyla çağrılınca** çalışır.

```gorev
`main` içinden `basari` fonksiyonunu çağır. Aksiyon çubuğunda `Görev tamam!` yazsın.
```

```baslangic
function basari(p, yazi)
{
    p.sendActionBar("§a" + yazi);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);
}

function main(c)
{
    var p = c.getSubject();

    // basari fonksiyonunu burada çağır
}
```

```cozum
function basari(p, yazi)
{
    p.sendActionBar("§a" + yazi);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);
}

function main(c)
{
    var p = c.getSubject();

    basari(p, "Görev tamam!");
}
```

```ipucu
Çağırırken `function` kelimesi yazılmaz. Yalnızca ad, parantez ve bilgiler: `ad(birinci, ikinci);`
```

```ipucu
`basari(p, "Görev tamam!");`
```

```denetim
dene("Aksiyon çubuğunda \"Görev tamam!\" yazıyor", function (d) {
  d.calistir();
  d.olsun(d.aksiyon().length > 0, "basari fonksiyonu çağrılmadı.");
  d.olsun(sade(d.aksiyon()[0]).indexOf("gorev tamam") >= 0, "Aksiyon çubuğunda \"" + duz(d.aksiyon()[0]) + "\" yazıyor.");
});
dene("Ses çalıyor", function (d) {
  d.calistir();
  d.olsun(d.ses().length > 0, "Ses çalmadı. Aksiyon çubuğuna elle yazmak yerine basari fonksiyonunu çağır.");
});
```

## Kendi fonksiyonun
bravo: İlk kendi emrini yazdın. İstediğin yerden, istediğin yazıyla çağırabilirsin.

Şimdi `basari`'nin kardeşini sen yaz. Bir şey ters gidince kırmızı yazı ve kalın bir ses verecek.

```gorev
`hata(p, yazi)` fonksiyonunu tamamla:

1. Aksiyon çubuğuna yazıyı **kırmızı** (`§c`) göstersin.
2. `minecraft:block.note.bass` sesini çalsın.
```

```baslangic
function basari(p, yazi)
{
    p.sendActionBar("§a" + yazi);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);
}

function hata(p, yazi)
{
    // iki satırı buraya yaz
}

function main(c)
{
    var p = c.getSubject();

    hata(p, "Anahtarın yok!");
}
```

```cozum
function basari(p, yazi)
{
    p.sendActionBar("§a" + yazi);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);
}

function hata(p, yazi)
{
    p.sendActionBar("§c" + yazi);
    p.playStaticSound("minecraft:block.note.bass", 1.0, 1.0);
}

function main(c)
{
    var p = c.getSubject();

    hata(p, "Anahtarın yok!");
}
```

```ipucu
`basari` fonksiyonunun içini kopyala; renk harfini ve ses adını değiştir.
```

```ipucu
Yazıyı elle yazma. `yazi` kutusunu kullan ki fonksiyon her mesajla çalışsın.
```

```denetim
dene("Aksiyon çubuğunda kırmızı \"Anahtarın yok!\" yazıyor", function (d) {
  d.calistir();
  d.olsun(d.aksiyon().length > 0, "Aksiyon çubuğuna bir şey yazılmadı.");
  d.olsun(/§c/i.test(d.aksiyon()[0]), "Yazı kırmızı değil. Başına \"§c\" + ekle.");
  d.olsun(sade(d.aksiyon()[0]).indexOf("anahtarin yok") >= 0, "\"" + duz(d.aksiyon()[0]) + "\" yazıyor.");
});
dene("note.bass sesi çalıyor", function (d) {
  d.calistir();
  d.olsun(d.ses().length > 0, "Ses çalmadı.");
  d.olsun(d.ses().indexOf("block.note.bass") >= 0, "Çalan ses: " + d.ses()[0] + ". minecraft:block.note.bass olmalı.");
});
dene("Başka bir yazıyla da çalışıyor", function (d) {
  d.fonk("hata", d.oyuncu, "Kapı kilitli");
  d.olsun(d.aksiyon().some(function (m) { return sade(m).indexOf("kapi kilitli") >= 0; }), "hata(p, \"Kapı kilitli\") çağrılınca o yazı çıkmadı. Tırnaklı yazı yerine yazi kutusunu kullan.");
});
```

```yanlis
function hata(p, yazi)
{
    p.sendActionBar("§cAnahtarın yok!");
    p.playStaticSound("minecraft:block.note.bass", 1.0, 1.0);
}

function main(c)
{
    var p = c.getSubject();
    hata(p, "Anahtarın yok!");
}
```

## Cevap veren fonksiyon
bravo: 13 can, 6 buçuk kalptir; oyuncu ekranda 7 kalp görür.
ortam: {"can": 13, "kontrol": ["can"]}

Bazı fonksiyonlar iş yapmaz, **hesaplar ve cevap verir**. Cevap `return` ile verilir ve çağrının yerine geçer:

```javascript
function ikiKati(sayi)
{
    return sayi * 2;
}

p.send("Sonuç: " + ikiKati(5));   // Sonuç: 10
```

Oyunda canın 20'dir ama ekranda 10 kalp görürsün: bir kalp iki candır. Yarım kalp de yer kapladığı için yukarı yuvarlamak gerekir: `Math.ceil(6.5)` sonucu 7'dir.

```gorev
`kalp(can)` fonksiyonu kalp sayısını cevap versin. Canı 13 olan oyuncu `Kalbin: 7` görsün.
```

```baslangic
function kalp(can)
{
    return 0;
}

function main(c)
{
    var p = c.getSubject();

    p.send("Kalbin: " + kalp(p.getHp()));
}
```

```cozum
function kalp(can)
{
    return Math.ceil(can / 2);
}

function main(c)
{
    var p = c.getSubject();

    p.send("Kalbin: " + kalp(p.getHp()));
}
```

```ipucu
`return` satırındaki 0'ın yerine hesabı yaz: can bölü 2.
```

```ipucu
Yarımlar için hepsini `Math.ceil( ... )` içine al.
```

```denetim
dene("kalp(20) cevabı 10", function (d) { var s = d.fonk("kalp", 20); d.olsun(s === 10, "kalp(20) cevabı " + s + "."); });
dene("kalp(13) cevabı 7", function (d) { var s = d.fonk("kalp", 13); d.olsun(s === 7, "kalp(13) cevabı " + s + ". Yarım kalp yukarı yuvarlanmalı."); });
dene("Canı 13 olan \"Kalbin: 7\" görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu(/kalbin: ?7$/), "Sohbette \"" + d.sonMesaj() + "\" yazıyor.");
}, { can: 13 });
```

## Return unutulursa
bravo: Hesaplamak yetmez, sonucu return ile geri vermek gerekir.

Çalıştır. Sohbette `Toplam: undefined` yazacak. `undefined` "bir şey yok" demektir: fonksiyon hesabı yaptı ama **cevabı geri vermedi**.

`undefined` gördüğünde ilk bakacağın yer budur.

```gorev
`topla` fonksiyonunu düzelt. `Toplam: 12` yazsın.
```

```baslangic
function topla(a, b)
{
    var sonuc = a + b;
}

function main(c)
{
    var p = c.getSubject();

    p.send("Toplam: " + topla(5, 7));
}
```

```cozum
function topla(a, b)
{
    var sonuc = a + b;

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();

    p.send("Toplam: " + topla(5, 7));
}
```

```baska
function topla(a, b)
{
    return a + b;
}

function main(c)
{
    var p = c.getSubject();
    p.send("Toplam: " + topla(5, 7));
}
```

```ipucu
`sonuc` kutusu doldu ama fonksiyonun içinde kaldı. Onu dışarı veren kelime hangisiydi?
```

```denetim
dene("Sohbette \"Toplam: 12\" yazıyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("undefined"), "Hâlâ undefined yazıyor. topla fonksiyonunda return yok.");
  d.olsun(d.gordu(/toplam: ?12$/), "Sohbette \"" + d.sonMesaj() + "\" yazıyor.");
});
dene("topla(100, 1) cevabı 101", function (d) { var s = d.fonk("topla", 100, 1); d.olsun(s === 101, "topla(100, 1) cevabı " + s + "."); });
```

## Sıfırdan bir fonksiyon
bravo: Karar ve cevap bir arada. Bir fonksiyonda birden çok return olabilir; ilk ulaşılan işi bitirir.

Bu sefer iskeleti de sen yazacaksın.

```gorev
`main`'in üstüne `buyuk(a, b)` adında bir fonksiyon yaz. Verilen iki sayıdan **büyük olanı** cevap versin.
```

```baslangic
// buyuk fonksiyonunu buraya yaz


function main(c)
{
    var p = c.getSubject();

    p.send("En yüksek puan: " + buyuk(35, 80));
}
```

```cozum
function buyuk(a, b)
{
    if (a > b)
    {
        return a;
    }

    return b;
}

function main(c)
{
    var p = c.getSubject();

    p.send("En yüksek puan: " + buyuk(35, 80));
}
```

```baska
function buyuk(a, b)
{
    return Math.max(a, b);
}

function main(c)
{
    var p = c.getSubject();
    p.send("En yüksek puan: " + buyuk(35, 80));
}
```

```ipucu
İskelet: `function buyuk(a, b)`, altına `{`, içi, sonra `}`.
```

```ipucu
İçinde: a, b'den büyükse `return a;`. Değilse `return b;`.
```

```denetim
dene("buyuk(35, 80) cevabı 80", function (d) { var s = d.fonk("buyuk", 35, 80); d.olsun(s === 80, "buyuk(35, 80) cevabı " + s + "."); });
dene("buyuk(9, 4) cevabı 9", function (d) { var s = d.fonk("buyuk", 9, 4); d.olsun(s === 9, "buyuk(9, 4) cevabı " + s + "."); });
dene("buyuk(6, 6) cevabı 6", function (d) { var s = d.fonk("buyuk", 6, 6); d.olsun(s === 6, "buyuk(6, 6) cevabı " + s + "."); });
dene("Sohbette 80 yazıyor", function (d) { d.calistir(); d.olsun(d.gordu(/80$/), "Sohbette \"" + d.sonMesaj() + "\" yazıyor."); });
```

## Son

- `function ad(bilgi1, bilgi2) { ... }` tarif eder, `ad(...)` çalıştırır.
- Yapan fonksiyon bir şeyi değiştirir, hesaplayan fonksiyon `return` ile cevap verir.
- `undefined` görürsen `return` satırını ara.
- Aynı üç satırı ikinci kez yazıyorsan fonksiyon yazma zamanı gelmiştir.
