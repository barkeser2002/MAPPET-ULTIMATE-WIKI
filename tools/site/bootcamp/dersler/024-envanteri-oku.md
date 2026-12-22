# Envanteri oku
slug: envanteri-oku
seviye: orta
bolum: Eşya ve envanter
sure: 5
simge: apple
ozet: Oyuncunun gözlerini tek tek gez, hangi eşyadan kaç tane olduğunu say.
hedef: "Çantanda 5 elmas var mı?" sorusuna doğru cevap veren bir fonksiyon yazacaksın.

Şimdiye kadar hep eşya **verdin**. Görev, takas ve market için eşyayı **sayabilmek** gerekir. Mappet'te "kaç elması var" diyen hazır bir emir yok; envanteri sen gezeceksin.

Envanter numaralı gözlerden oluşur:

- `0` ile `8` arası: ekranın altındaki dokuz göz.
- `9` ile `35` arası: çanta.
- `36` ile `40` arası: zırh ve ikinci el.

Her gözde bir **eşya yığını** durur: kimliği ve adedi vardır. Boş gözde bile boş bir yığın gelir, `null` gelmez; bu yüzden `isEmpty()` ile sorarsın.

## Bir gözü oku
ortam: {"esyalar": [["diamond", 5], ["bread", 12]]}
bravo: Kimlik ve adet: envanterle ilgili her iş bu iki bilgiyle başlar.

```javascript
var env = p.getInventory();
var yigin = env.getStack(0);          // ilk göz

yigin.getItem().getId()               // "minecraft:diamond"
yigin.getCount()                      // 5
```

Kimlik `minecraft:` ile başlar. Yalnızca `diamond` diye karşılaştırırsan hiçbir zaman tutmaz.

```gorev
İlk **iki** gözü yaz: `minecraft:diamond x5` ve `minecraft:bread x12`.
```

```baslangic
function yaz(p, yigin)
{
    p.send("eşya");
}

function main(c)
{
    var p = c.getSubject(),
        env = p.getInventory();

    yaz(p, env.getStack(0));
}
```

```cozum
function yaz(p, yigin)
{
    p.send(yigin.getItem().getId() + " x" + yigin.getCount());
}

function main(c)
{
    var p = c.getSubject(),
        env = p.getInventory();

    yaz(p, env.getStack(0));
    yaz(p, env.getStack(1));
}
```

```ipucu
Kimlik iki adımda gelir: önce `getItem()`, sonra `getId()`.
```

```ipucu
İkinci gözün numarası 1'dir. Aynı fonksiyonu bir daha çağır.
```

```denetim
dene("İki göz de yazıyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("minecraft:diamond x5"), "\"minecraft:diamond x5\" satırı yok. İlk satır: \"" + duz(d.sohbet()[0] || "") + "\"");
  d.olsun(d.gordu("minecraft:bread x12"), "İkinci göz yazmadı: \"minecraft:bread x12\" bekleniyordu.");
}, { esyalar: [["diamond", 5], ["bread", 12]] });
```

## Hepsini gez ve say
ortam: {"esyalar": [["diamond", 5], ["bread", 12], null, ["diamond", 3]]}
bravo: Bu fonksiyon görevlerin, marketin ve takasın temeli. Bir köşeye kaydet.

Elmas iki ayrı gözde olabilir. O yüzden bütün gözler gezilir ve **uyanlar toplanır**. Kalıp, kolay seviyede öğrendiğin toplama döngüsüdür:

1. Sayacı 0'dan başlat.
2. Her gözde: kimlik aradığım mı? Evetse adedini ekle.
3. Döngüden **sonra** cevabı ver.

```gorev
`esyaSay(p, id)` oyuncunun üstündeki o eşyanın toplam adedini versin.
```

```baslangic
function esyaSay(p, id)
{
    var env = p.getInventory(),
        toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var yigin = env.getStack(i);

        // kimliği id ise adedini toplama ekle
    }

    return toplam;
}

function main(c)
{
    var p = c.getSubject();

    p.send("§bElmas: §f" + esyaSay(p, "minecraft:diamond"));
    p.send("§6Ekmek: §f" + esyaSay(p, "minecraft:bread"));
}
```

```cozum
function esyaSay(p, id)
{
    var env = p.getInventory(),
        toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var yigin = env.getStack(i);

        if (yigin.getItem().getId() === id) toplam += yigin.getCount();
    }

    return toplam;
}

function main(c)
{
    var p = c.getSubject();

    p.send("§bElmas: §f" + esyaSay(p, "minecraft:diamond"));
    p.send("§6Ekmek: §f" + esyaSay(p, "minecraft:bread"));
}
```

```ipucu
Şart: `yigin.getItem().getId() === id`
```

```ipucu
Eklenen şey 1 değil, yığının adedi: `toplam += yigin.getCount();`
```

```yanlis
function esyaSay(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        if (env.getStack(i).getItem().getId() === id) toplam++;
    }

    return toplam;
}

function main(c) { esyaSay(c.getSubject(), "minecraft:diamond"); }
```

```denetim
dene("Ayrı gözlerdeki elmaslar toplanıyor", function (d) {
  var n = d.fonk("esyaSay", d.oyuncu, "minecraft:diamond");
  d.olsun(n === 8, "5 ve 3 elmas iki ayrı gözde; cevap " + n + " oldu, 8 olmalıydı.");
}, { esyalar: [["diamond", 5], ["bread", 12], null, ["diamond", 3]] });
dene("Olmayan eşya için 0", function (d) { var n = d.fonk("esyaSay", d.oyuncu, "minecraft:apple"); d.olsun(n === 0, "Üstünde elma yok ama cevap " + n + " oldu."); }, { esyalar: [["diamond", 5]] });
```

## Yetiyor mu
ortam: {"esyalar": [["diamond", 3], ["bread", 1]]}
bravo: Oyuncu neyin eksik olduğunu da biliyor. Görev panosu böyle çalışır.

Bir demirci kılıç için birden çok malzeme ister. İstekler tabloda, sayma fonksiyonu hazır. Eksik olanları tek tek söyleyelim.

```gorev
`ISTEK` tablosundaki her malzeme için eldeki adedi ve isteneni yaz: `Elmas: 3 / 5`. Hepsi yetiyorsa en sona `Hazırsın!`, yetmiyorsa `Eksiğin var.` yaz.
```

```baslangic
var ISTEK = [
    { ad: "Elmas", id: "minecraft:diamond", adet: 5 },
    { ad: "Çubuk", id: "minecraft:stick", adet: 1 }
];

function esyaSay(p, id)
{
    var env = p.getInventory(),
        toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var yigin = env.getStack(i);

        if (yigin.getItem().getId() === id) toplam += yigin.getCount();
    }

    return toplam;
}

function main(c)
{
    var p = c.getSubject(),
        tamam = true;

    for (var i = 0; i < ISTEK.length; i++)
    {
        var m = ISTEK[i];
    }

    p.send(tamam ? "§aHazırsın!" : "§cEksiğin var.");
}
```

```cozum
var ISTEK = [
    { ad: "Elmas", id: "minecraft:diamond", adet: 5 },
    { ad: "Çubuk", id: "minecraft:stick", adet: 1 }
];

function esyaSay(p, id)
{
    var env = p.getInventory(),
        toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var yigin = env.getStack(i);

        if (yigin.getItem().getId() === id) toplam += yigin.getCount();
    }

    return toplam;
}

function main(c)
{
    var p = c.getSubject(),
        tamam = true;

    for (var i = 0; i < ISTEK.length; i++)
    {
        var m = ISTEK[i],
            eldeki = esyaSay(p, m.id);

        p.send(m.ad + ": " + eldeki + " / " + m.adet);

        if (eldeki < m.adet) tamam = false;
    }

    p.send(tamam ? "§aHazırsın!" : "§cEksiğin var.");
}
```

```ipucu
Döngünün içinde önce say: `var eldeki = esyaSay(p, m.id);` sonra satırı yaz.
```

```ipucu
`tamam` baştan `true`. **Bir tane bile** eksik görürsen `false` yap; bir daha `true` yapma.
```

```yanlis
var ISTEK = [
    { ad: "Elmas", id: "minecraft:diamond", adet: 5 },
    { ad: "Çubuk", id: "minecraft:stick", adet: 1 }
];

function esyaSay(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++) if (env.getStack(i).getItem().getId() === id) toplam += env.getStack(i).getCount();

    return toplam;
}

function main(c)
{
    var p = c.getSubject(), tamam = true;

    for (var i = 0; i < ISTEK.length; i++)
    {
        var n = esyaSay(p, ISTEK[i].id);

        p.send(ISTEK[i].ad + ": " + n + " / " + ISTEK[i].adet);
        tamam = n >= ISTEK[i].adet;
    }

    p.send(tamam ? "Hazırsın!" : "Eksiğin var.");
}
```

```denetim
dene("Eldeki ve istenen yazıyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("elmas: 3 / 5"), "\"Elmas: 3 / 5\" satırı yok."); d.olsun(d.gordu("cubuk: 0 / 1"), "\"Çubuk: 0 / 1\" satırı yok.");
}, { esyalar: [["diamond", 3]] });
dene("Tek eksik bile yetmiyor", function (d) {
  d.calistir(); d.olsun(d.gordu("eksigin var") && !d.gordu("hazirsin"), "Elmas eksik, çubuk tamam; yine de \"" + d.sonMesaj() + "\" yazdı.");
}, { esyalar: [["diamond", 3], ["stick", 1]] });
dene("Hepsi varsa hazır", function (d) {
  d.calistir(); d.olsun(d.gordu("hazirsin"), "5 elmas ve 1 çubukla \"" + d.sonMesaj() + "\" yazdı.");
}, { esyalar: [["stick", 1], ["diamond", 5]] });
```

## Son

- `p.getInventory()`, `getStack(i)`, `getItem().getId()`, `getCount()`.
- Aynı eşya birkaç gözde olabilir; hep hepsini gez.
- Boş göz `null` değil, boş yığındır.

Bütün yöntemler: [eşya ve envanter kopya kâğıdı](kopya-kagidi/esya-ve-envanter.md). Saymayı öğrendin; sırada eksiltmek var.
