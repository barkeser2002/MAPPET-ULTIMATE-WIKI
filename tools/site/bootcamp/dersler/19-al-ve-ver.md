# Al ve ver: takas
slug: al-ve-ver
seviye: orta
bolum: Eşya ve envanter
sure: 5
simge: emerald
ozet: Oyuncudan tam sayıda eşya al, karşılığını ver. Yarım kalan ödeme olmasın.
hedef: 7 zümrüt alıp 1 elma veren, hiçbir durumda fazla ya da eksik almayan bir takas yazacaksın.

Eşya almak saymaktan zordur. 7 zümrüt istiyorsun, oyuncuda üç göz var: 4, 2 ve 10 zümrüt. Birinci gözü boşalt (4), ikinciyi boşalt (2), üçüncüden **yalnızca 1** al.

Akılda tutulacak tek şey: **daha kaç tane almam lazım?** Buna `kalan` diyeceğiz. 7'den başlar, her gözde azalır, 0 olunca iş biter.

## Bir gözden al
bravo: Math.min "ikisinden küçüğü" demek. Fazla almayı imkânsız yapar.

Bir gözden kaç tane alınır? Gözdeki adet ile gerekenden **küçük olanı**:

- Gözde 4 var, 7 lazım: 4 al, 3 kaldı.
- Gözde 10 var, 1 lazım: 1 al, bitti.

Bunun hazır hesabı `Math.min(gozdeki, kalan)`.

Yığını azaltan emir `yigin.setCount(yeni)`. 0 yaparsan göz boşalır.

```gorev
`gozdenAl(yigin, kalan)` yığından alınabilecek kadarını alsın ve **kaç tane aldığını** versin.
```

```baslangic
function gozdenAl(yigin, kalan)
{
    var al = kalan;

    yigin.setCount(yigin.getCount() - al);

    return al;
}

function main(c)
{
    var p = c.getSubject(),
        yigin = mappet.createItem("minecraft:emerald", 4);

    p.send("7 lazım, 4 var. Alınan: " + gozdenAl(yigin, 7));
    p.send("Yığında kalan: " + yigin.getCount());
}
```

```cozum
function gozdenAl(yigin, kalan)
{
    var al = Math.min(yigin.getCount(), kalan);

    yigin.setCount(yigin.getCount() - al);

    return al;
}

function main(c)
{
    var p = c.getSubject(),
        yigin = mappet.createItem("minecraft:emerald", 4);

    p.send("7 lazım, 4 var. Alınan: " + gozdenAl(yigin, 7));
    p.send("Yığında kalan: " + yigin.getCount());
}
```

```ipucu
Yalnızca `al` satırı yanlış. Gözdekinden fazlasını alamazsın: `Math.min(yigin.getCount(), kalan)`
```

```denetim
dene("4 varken 7 istenince 4 alıyor", function (d) {
  var y = d.ortam.mappet.createItem("emerald", 4), n = d.fonk("gozdenAl", y, 7);
  d.olsun(n === 4, "Cevap " + n + " oldu, 4 olmalıydı."); d.olsun(y.getCount() === 0, "Yığında " + y.getCount() + " kaldı, boşalmalıydı.");
});
dene("10 varken 1 istenince 1 alıyor", function (d) {
  var y = d.ortam.mappet.createItem("emerald", 10), n = d.fonk("gozdenAl", y, 1);
  d.olsun(n === 1 && y.getCount() === 9, "Alınan " + n + ", kalan " + y.getCount() + ". 1 alınıp 9 kalmalıydı.");
});
```

## Bütün gözlerden al
ortam: {"esyalar": [["emerald", 4], ["bread", 5], ["emerald", 2], ["emerald", 10]]}
bravo: 4, 2 ve 1. Tam 7 zümrüt, ekmeğe dokunulmadı.

```gorev
`esyaAl(p, id, adet)` bütün gözleri gezsin, yalnızca aranan eşyadan alsın ve `kalan` 0 olunca dursun.
```

```baslangic
function esyaAl(p, id, adet)
{
    var env = p.getInventory(),
        kalan = adet;

    for (var i = 0; i < env.size() && kalan > 0; i++)
    {
        var yigin = env.getStack(i);

        // kimliği başkaysa bu gözü atla

        var al = Math.min(yigin.getCount(), kalan);

        yigin.setCount(yigin.getCount() - al);

        // kalan azalmalı
    }
}

function main(c)
{
    esyaAl(c.getSubject(), "minecraft:emerald", 7);
}
```

```cozum
function esyaAl(p, id, adet)
{
    var env = p.getInventory(),
        kalan = adet;

    for (var i = 0; i < env.size() && kalan > 0; i++)
    {
        var yigin = env.getStack(i);

        if (yigin.getItem().getId() !== id) continue;

        var al = Math.min(yigin.getCount(), kalan);

        yigin.setCount(yigin.getCount() - al);
        kalan -= al;
    }
}

function main(c)
{
    esyaAl(c.getSubject(), "minecraft:emerald", 7);
}
```

```ipucu
Döngüde "bunu geç, sıradakine bak" demek `continue` ile olur: `if (yigin.getItem().getId() !== id) continue;`
```

```ipucu
Aldığın kadarını borçtan düş: `kalan -= al;`
```

```denetim
dene("Tam 7 zümrüt alınıyor", function (d) {
  d.calistir(); d.olsun(d.esya("emerald") === 9, "16 zümrütten 7 alınınca 9 kalmalı; " + d.esya("emerald") + " kaldı.");
}, { esyalar: [["emerald", 4], ["bread", 5], ["emerald", 2], ["emerald", 10]] });
dene("Başka eşyaya dokunulmuyor", function (d) {
  d.calistir(); d.olsun(d.esya("bread") === 5, "Ekmekten de alınmış: 5 taneden " + d.esya("bread") + " kaldı.");
}, { esyalar: [["bread", 5], ["emerald", 10]] });
```

## Denetle, öde, ver
ortam: {"esyalar": [["emerald", 10]]}
bravo: Önce denetle, sonra öde, en son ver. Marketin de görevin de iskeleti bu üç satır.

Takasta sıra **her şeydir**:

1. **Denetle:** yetiyor mu? Yetmiyorsa hiçbir şeye dokunmadan bitir.
2. **Öde:** eşyayı al.
3. **Ver:** ödülü ver.

Denetlemeden alırsan, 3 zümrüdü olan oyuncu 3 zümrüdünü kaybeder ve hiçbir şey almaz.

```gorev
Takası tamamla: 7 zümrüt karşılığı 1 altın elma (`minecraft:golden_apple`). Yetmiyorsa kaç zümrüdü olduğunu söyle ve hiçbir şey alma.
```

```baslangic
var TAKAS = { ucretId: "minecraft:emerald", ucret: 7, odul: "minecraft:golden_apple" };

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

function esyaAl(p, id, adet)
{
    var env = p.getInventory(),
        kalan = adet;

    for (var i = 0; i < env.size() && kalan > 0; i++)
    {
        var yigin = env.getStack(i);

        if (yigin.getItem().getId() !== id) continue;

        var al = Math.min(yigin.getCount(), kalan);

        yigin.setCount(yigin.getCount() - al);
        kalan -= al;
    }
}

function main(c)
{
    var p = c.getSubject();

    esyaAl(p, TAKAS.ucretId, TAKAS.ucret);
}
```

```cozum
var TAKAS = { ucretId: "minecraft:emerald", ucret: 7, odul: "minecraft:golden_apple" };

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

function esyaAl(p, id, adet)
{
    var env = p.getInventory(),
        kalan = adet;

    for (var i = 0; i < env.size() && kalan > 0; i++)
    {
        var yigin = env.getStack(i);

        if (yigin.getItem().getId() !== id) continue;

        var al = Math.min(yigin.getCount(), kalan);

        yigin.setCount(yigin.getCount() - al);
        kalan -= al;
    }
}

function main(c)
{
    var p = c.getSubject(),
        eldeki = esyaSay(p, TAKAS.ucretId);

    if (eldeki < TAKAS.ucret)
    {
        p.send("§cBunun için " + TAKAS.ucret + " zümrüt gerekir, sende " + eldeki + " var.");
        return;
    }

    esyaAl(p, TAKAS.ucretId, TAKAS.ucret);
    p.giveItem(mappet.createItem(TAKAS.odul, 1));
    p.send("§aTakas tamam.");
}
```

```ipucu
Yalnızca `main` değişecek. Önce `var eldeki = esyaSay(p, TAKAS.ucretId);`
```

```ipucu
`if (eldeki < TAKAS.ucret) { p.send(...); return; }` satırı `esyaAl` çağrısından **önce** gelmeli.
```

```denetim
dene("Yeterse takas oluyor", function (d) {
  d.calistir();
  d.olsun(d.esya("emerald") === 3, "10 zümrütten sonra " + d.esya("emerald") + " kaldı, 3 kalmalıydı."); d.olsun(d.esya("golden_apple") === 1, "Altın elma gelmedi.");
}, { esyalar: [["emerald", 10]] });
dene("Tam 7 zümrüt de yetiyor", function (d) { d.calistir(); d.olsun(d.esya("golden_apple") === 1 && d.esya("emerald") === 0, "Tam 7 zümrütle takas olmadı."); }, { esyalar: [["emerald", 7]] });
dene("Yetmezse hiçbir şey alınmıyor", function (d) {
  d.calistir();
  d.olsun(d.esya("emerald") === 3, "Oyuncunun 3 zümrüdü vardı, " + d.esya("emerald") + " kaldı. Denetim almadan önce olmalı.");
  d.olsun(!d.esya("golden_apple"), "Yetmediği halde ödül verildi."); d.olsun(d.gordu(/3/), "Mesajda eldeki zümrüt sayısı (3) yazmıyor: \"" + d.sonMesaj() + "\"");
}, { esyalar: [["emerald", 3]] });
```

## Son

- `kalan` borcu tutar, `Math.min` fazlasını engeller, `continue` ilgisiz gözü atlar.
- Sıra: denetle, öde, ver.
- Denetim başarısızsa hiçbir şey değişmemiş olmalı.

Oyunda dolu envantere verilen eşya yere düşer, kaybolmaz. Ama yere düşeni **başkası** alabilir; pahalı ödüllerde bunu hesaba kat.
