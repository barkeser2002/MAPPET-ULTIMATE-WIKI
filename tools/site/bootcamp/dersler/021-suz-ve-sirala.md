# Süz ve sırala
slug: suz-ve-sirala
seviye: orta
bolum: Veriyi düzenle
sure: 5
simge: gold_ingot
ozet: Listeden istediklerini ayıkla, büyükten küçüğe diz, ilk üçü göster.
hedef: Bir listeyi üç adımda lider tablosuna çevireceksin: süz, sırala, yaz.

Sunucularda en sık istenen şeylerden biri: "En çok parası olan ilk üç kişi". Üç ayrı iş var ve her birinin hazır bir emri var:

1. **Süz:** şarta uymayanları at. `liste.filter(...)`
2. **Sırala:** büyükten küçüğe diz. `liste.sort(...)`
3. **Kes:** ilk üçü al. `liste.slice(0, 3)`

Üçüne de bir **fonksiyon** veriyorsun: "her eleman için bunu sor". Aynı şeyi `scheduleScript` ile yapmıştın.

## Şarta uyanları süz
bravo: Döngü, if ve boş dizi yazmadan süzdün. Asıl liste olduğu gibi duruyor.

`filter` her elemanı sırayla fonksiyona verir. Fonksiyon **true** derse eleman kalır, **false** derse atılır:

```javascript
var buyukler = [3, 12, 7, 20].filter(function (sayi)
{
    return sayi > 5;
});
// [12, 7, 20]
```

`return` unutulursa cevap boş sayılır ve **hepsi atılır**.

```gorev
Yalnızca parası 100 ya da üstünde olanlar kalsın.
```

```baslangic
var OYUNCULAR = [
    { ad: "Ece", para: 340 },
    { ad: "Kaan", para: 45 },
    { ad: "Mert", para: 100 },
    { ad: "Naz", para: 12 }
];

function zenginler(liste)
{
    return liste.filter(function (kisi)
    {
        return true;
    });
}

function main(c)
{
    var p = c.getSubject(),
        kalan = zenginler(OYUNCULAR);

    p.send("§6Parası 100 ve üstü olan: §f" + kalan.length + " kişi");

    for (var i = 0; i < kalan.length; i++)
    {
        p.send(kalan[i].ad + ": " + kalan[i].para);
    }
}
```

```cozum
var OYUNCULAR = [
    { ad: "Ece", para: 340 },
    { ad: "Kaan", para: 45 },
    { ad: "Mert", para: 100 },
    { ad: "Naz", para: 12 }
];

function zenginler(liste)
{
    return liste.filter(function (kisi)
    {
        return kisi.para >= 100;
    });
}

function main(c)
{
    var p = c.getSubject(),
        kalan = zenginler(OYUNCULAR);

    p.send("§6Parası 100 ve üstü olan: §f" + kalan.length + " kişi");

    for (var i = 0; i < kalan.length; i++)
    {
        p.send(kalan[i].ad + ": " + kalan[i].para);
    }
}
```

```ipucu
`true` yerine bir soru yaz. Eldeki kutu `kisi`, parası `kisi.para`.
```

```ipucu
100'ün kendisi de sayılsın: `>=`
```

```yanlis
var OYUNCULAR = [{ ad: "Ece", para: 340 }, { ad: "Mert", para: 100 }];

function zenginler(liste)
{
    return liste.filter(function (kisi) { return kisi.para > 100; });
}

function main(c) { c.getSubject().send("" + zenginler(OYUNCULAR).length); }
```

```denetim
dene("100 ve üstü kalıyor", function (d) {
  var s = d.fonk("zenginler", [{ ad: "A", para: 99 }, { ad: "B", para: 100 }, { ad: "C", para: 500 }]).map(function (k) { return k.ad; }).join(", ");
  d.olsun(s === "B, C", "Parası 99, 100 ve 500 olan A, B, C verildi; kalanlar: " + (s || "hiç kimse") + ". B ve C kalmalıydı.");
});
dene("Asıl liste bozulmuyor", function (d) {
  var l = [{ ad: "A", para: 1 }, { ad: "B", para: 200 }];
  d.fonk("zenginler", l);
  d.olsun(l.length === 2, "Verilen listeden eleman silinmiş. filter yeni liste verir, eskisine dokunma.");
});
```

## Büyükten küçüğe sırala
bravo: b eksi a büyükten küçüğe, a eksi b küçükten büyüğe. Bunu ezberlemeye değer.

`sort` iki elemanı karşılaştırmanı ister ve cevabın **işaretine** bakar: eksi çıkarsa ilki öne, artı çıkarsa ikincisi öne geçer.

```javascript
sayilar.sort(function (a, b) { return a - b; });   // küçükten büyüğe
sayilar.sort(function (a, b) { return b - a; });   // büyükten küçüğe
```

Fonksiyon vermezsen `sort` sayıları **yazı gibi** dizer: 100, 9'dan önce gelir, çünkü "1" harfi "9"dan öncedir. Aşağıdaki hata tam da bu.

```gorev
`sirala` listeyi paraya göre **büyükten küçüğe** dizsin.
```

```baslangic
function sirala(liste)
{
    return liste.sort();
}

function main(c)
{
    var p = c.getSubject();

    var sirali = sirala([
        { ad: "Kaan", para: 45 },
        { ad: "Ece", para: 340 },
        { ad: "Naz", para: 9 },
        { ad: "Mert", para: 100 }
    ]);

    for (var i = 0; i < sirali.length; i++)
    {
        p.send((i + 1) + ". " + sirali[i].ad + " §e" + sirali[i].para);
    }
}
```

```cozum
function sirala(liste)
{
    return liste.sort(function (a, b)
    {
        return b.para - a.para;
    });
}

function main(c)
{
    var p = c.getSubject();

    var sirali = sirala([
        { ad: "Kaan", para: 45 },
        { ad: "Ece", para: 340 },
        { ad: "Naz", para: 9 },
        { ad: "Mert", para: 100 }
    ]);

    for (var i = 0; i < sirali.length; i++)
    {
        p.send((i + 1) + ". " + sirali[i].ad + " §e" + sirali[i].para);
    }
}
```

```ipucu
`sort` parantezinin içine `function (a, b) { return ...; }` gelecek.
```

```ipucu
`a` ve `b` birer kişi. Karşılaştırılacak olan paraları: `b.para - a.para`
```

```denetim
dene("En zengin en üstte", function (d) {
  var s = d.fonk("sirala", [{ ad: "A", para: 9 }, { ad: "B", para: 100 }, { ad: "C", para: 45 }]).map(function (k) { return k.para; }).join(", ");
  d.olsun(s === "100, 45, 9", "9, 100, 45 verildi, sonuç: " + s + ". 100, 45, 9 olmalıydı.");
});
```

## Lider tablosu
ortam: {"oyuncular": [{"ad": "Ece", "seviye": 12}, {"ad": "Kaan", "seviye": 0}, {"ad": "Mert", "seviye": 30}, {"ad": "Naz", "seviye": 7}], "seviye": 9, "kontrol": ["seviye"]}
bravo: Süz, sırala, kes. Aynı üç adımla her lider tablosu yazılır.

Oyundan gelen listeler **dizi değildir**. `getAllPlayers()` Java listesi verir; onda `size()` ve `get(i)` vardır ama `filter` ve `sort` yoktur. Çevirmek tek emirdir:

```javascript
var liste = Java.from(c.getServer().getAllPlayers());
```

```gorev
Seviyesi 0 olanları at, seviyeye göre büyükten küçüğe diz ve **ilk üçü** yaz: `1. Mert 30`
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    var liste = c.getServer().getAllPlayers();

    // 1. seviyesi 0 olanları at
    // 2. seviyeye göre büyükten küçüğe diz
    // 3. ilk üçü al

    for (var i = 0; i < liste.length; i++)
    {
        p.send((i + 1) + ". " + liste[i].getName() + " §e" + liste[i].getXpLevel());
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    var liste = Java.from(c.getServer().getAllPlayers())
        .filter(function (o) { return o.getXpLevel() > 0; })
        .sort(function (a, b) { return b.getXpLevel() - a.getXpLevel(); })
        .slice(0, 3);

    for (var i = 0; i < liste.length; i++)
    {
        p.send((i + 1) + ". " + liste[i].getName() + " §e" + liste[i].getXpLevel());
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    var liste = Java.from(c.getServer().getAllPlayers());

    liste = liste.filter(function (o)
    {
        return o.getXpLevel() !== 0;
    });

    liste.sort(function (a, b)
    {
        return b.getXpLevel() - a.getXpLevel();
    });

    for (var i = 0; i < 3 && i < liste.length; i++)
    {
        p.send((i + 1) + ". " + liste[i].getName() + " " + liste[i].getXpLevel());
    }
}
```

```ipucu
İlk iş çevirmek: `Java.from(c.getServer().getAllPlayers())`. Yoksa `filter` için "böyle bir emir yok" der.
```

```ipucu
Burada seviye nokta ile değil emirle okunur: `o.getXpLevel()`. Süzme şartı `> 0`, sıralama `b.getXpLevel() - a.getXpLevel()`.
```

```denetim
dene("İlk üç doğru sırada", function (d) {
  d.calistir();
  var l = d.sohbet().map(duz);
  d.olsun(l.length === 3, "Tabloda " + l.length + " satır var, 3 olmalı.");
  ["1. Mert 30", "2. Ece 12", "3. Oyuncu 9"].forEach(function (s, i) { d.olsun(sade(l[i]) === sade(s), (i + 1) + ". satır \"" + l[i] + "\" oldu, \"" + s + "\" olmalıydı."); });
}, { ad: "Oyuncu", seviye: 9, oyuncular: [{ ad: "Ece", seviye: 12 }, { ad: "Kaan", seviye: 0 }, { ad: "Mert", seviye: 30 }, { ad: "Naz", seviye: 7 }] });
dene("Sunucuda iki kişi varken de çalışıyor", function (d) {
  d.calistir();
  d.olsun(d.sohbet().length === 1, "Biri 5, biri 0 seviyeyken " + d.sohbet().length + " satır çıktı; 0 seviye olan tabloya girmemeli.");
}, { seviye: 5, oyuncular: [{ ad: "Ece", seviye: 0 }] });
dene("Önce sıralıyor, sonra ilk üçü alıyor", function (d) {
  d.calistir(); var l = d.sohbet().map(duz);
  ["1. Naz 40", "2. Ece 5", "3. Oyuncu 2"].forEach(function (s, i) { d.olsun(sade(l[i] || "") === sade(s), "Naz listenin sonunda ama en yüksek seviye onda (40). " + (i + 1) + ". satır \"" + (l[i] || "") + "\" oldu, \"" + s + "\" olmalıydı. slice, sort'tan sonra gelmeli."); });
}, { ad: "Oyuncu", seviye: 2, oyuncular: [{ ad: "Ece", seviye: 5 }, { ad: "Kaan", seviye: 0 }, { ad: "Mert", seviye: 1 }, { ad: "Naz", seviye: 40 }] });
```

## Son

- `filter` true diyenleri tutar, `sort` işarete bakar, `slice(0, 3)` ilk üçü alır.
- `b - a` büyükten küçüğe.
- Oyundan gelen listeyi önce `Java.from(...)` ile diziye çevir.

`filter` yeni liste verir, `sort` ise **listenin kendisini** değiştirir. Tepedeki ayar dizini sıralayacaksan önce `slice()` ile kopyasını al. Kalan dizi emirleri: [JavaScript temelleri](kopya-kagidi/javascript-temelleri.md).
