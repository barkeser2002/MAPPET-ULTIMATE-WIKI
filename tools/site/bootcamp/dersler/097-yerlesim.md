# Yerleşim: satır, sütun, ızgara
slug: yerlesim
seviye: zor
bolum: Arayüz
sure: 14
simge: bookshelf
ozet: Her ekranda düzgün duran, ürün eklenince kendi büyüyen bir pencere kur.
hedef: Başlığı, kaydırmalı listesi ve alt çubuğu olan bir pazar penceresi kuracaksın. Küçük ekranda da büyük ekranda da taşmayacak.

Geçen derste üç düğmeyi tek tek yerleştirdin. Bir pazarda kırk ürün olur. Her birine elle yer yazarsan araya tek ürün eklediğin gün geri kalan otuz dokuzunu kaydırman gerekir.

Kitaplığa kitap dizer gibi düşün. Kitapların yerini cetvelle ölçmezsin; **raf** tutar, kitaplar yan yana dizilir. Mappet'te üç çeşit raf var:

| Raf | Dizişi |
| --- | --- |
| `column` | Alt alta |
| `row` | Yan yana |
| `grid` | Izgara: soldan sağa, dolunca alt satıra |

## Alt alta: sütun
bravo: Kömür araya girdi, ötekiler kendiliğinden aşağı kaydı. Hiçbir y değerine dokunmadın.

Aşağıdaki pencerede dört düğmenin yeri elle yazılmış. Pazarcı listenin **başına** Kömür koymak istiyor. Elle yazarsan dört satırın da `y` değerini değiştirmen gerekir. Sütun bunu senin yerine yapar:

```javascript
var liste = ui.column(4);
liste.getCurrent().rxy(0.5, 0.2).w(140).anchor(0.5, 0);

liste.button("Ekmek").id("ekmek").h(18);
```

- `ui.column(4)` araları 4 piksel olan bir sütun açar.
- `liste.button(...)` düğmeyi sütunun **içine** koyar. `ui.button(...)` yazarsan düğme sütunun dışında, köşede kalır.
- `liste.getCurrent()` sütunun **kendisidir**. Yerini ve genişliğini ona yazarsın.

Sütun içindekilerin yerini ve genişliğini kendi verir. Senden yalnız yükseklik ister: `.h(18)`.

```gorev
1. Araları 4 piksel olan bir sütun aç; `rxy(0.5, 0.2)`, `w(140)`, `anchor(0.5, 0)` ile ortaya koy.
2. Dört düğmeyi sütunun içine taşı, `xy` ve `wh` yerine `h(18)` yaz.
3. En başa id'si `komur` olan **Kömür** düğmesini ekle.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Ekmek").id("ekmek").xy(20, 40).wh(140, 18);
    ui.button("Elma").id("elma").xy(20, 62).wh(140, 18);
    ui.button("Kılıç").id("kilic").xy(20, 84).wh(140, 18);
    ui.button("Yay").id("yay").xy(20, 106).wh(140, 18);

    p.openUI(ui);
}

function handler(c)
{
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(4);

    liste.getCurrent().rxy(0.5, 0.2).w(140).anchor(0.5, 0);

    liste.button("Kömür").id("komur").h(18);
    liste.button("Ekmek").id("ekmek").h(18);
    liste.button("Elma").id("elma").h(18);
    liste.button("Kılıç").id("kilic").h(18);
    liste.button("Yay").id("yay").h(18);

    p.openUI(ui);
}

function handler(c)
{
}
```

```baska
var URUNLER = [["komur", "Kömür"], ["ekmek", "Ekmek"], ["elma", "Elma"], ["kilic", "Kılıç"], ["yay", "Yay"]];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(4);

    liste.getCurrent().rx(0.5).ry(0.2).w(140).anchor(0.5, 0);

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i][1]).id(URUNLER[i][0]).h(18);
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(4);

    liste.getCurrent().rxy(0.5, 0.2).w(140).anchor(0.5, 0);

    ui.button("Kömür").id("komur").h(18);
    ui.button("Ekmek").id("ekmek").h(18);
    ui.button("Elma").id("elma").h(18);
    ui.button("Kılıç").id("kilic").h(18);
    ui.button("Yay").id("yay").h(18);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Kömür").id("komur").xy(20, 40).wh(140, 18);
    ui.button("Ekmek").id("ekmek").xy(20, 40).wh(140, 18);
    ui.button("Elma").id("elma").xy(20, 62).wh(140, 18);
    ui.button("Kılıç").id("kilic").xy(20, 84).wh(140, 18);
    ui.button("Yay").id("yay").xy(20, 106).wh(140, 18);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var liste = ui.column(4);

    liste.getCurrent().rxy(0.5, 0.2).w(140).anchor(0.5, 0);

    liste.button("Kömür").id("komur");
    liste.button("Ekmek").id("ekmek");
    liste.button("Elma").id("elma");
    liste.button("Kılıç").id("kilic");
    liste.button("Yay").id("yay");

    p.openUI(ui);
}

function handler(c)
{
}
```

```ipucu
Düğmeler köşeye toplandıysa `ui.button` yazmışsındır. Sütunun içine koymak için `liste.button` gerekir.
```

```ipucu
Yazılar üst üste biniyor ve düğmelerin zemini yoksa `.h(18)` eksiktir.
```

```denetim
var SIRA = ["komur", "ekmek", "elma", "kilic", "yay"];
dene("Beş düğmeye de basılabiliyor", function (d) { d.calistir(); var u = d.pencere(); SIRA.forEach(function (id) { d.olsun(u.bul(id), "Pencerede id'si \"" + id + "\" olan bir düğme yok."); }); SIRA.forEach(function (id) { d.olsun(d.tikla(id), "Düğmeye basılamadı: " + d.neden + "."); }); });
dene("Kömür en üstte, aralar eşit", function (d) { d.calistir(); var u = d.pencere(), b = u.binen(), o = null; d.olsun(!b, "Düğmeler üst üste biniyor: " + b + "."); SIRA.forEach(function (id) { var y = u.yer(id).y; if (o !== null) d.olsun(y - o === 22, "\"" + id + "\" bir öncekinden " + (y - o) + " piksel aşağıda. 18 yükseklik ve 4 aralıkla 22 olmalı."); o = y; }); });
dene("Liste ekranın ortasında", function (d) { [[427, 240], [640, 360]].forEach(function (e) { d.temizle(); d.calistir(); var y = d.pencere(null, e[0], e[1]).yer("komur"), k = Math.round(y.x + y.w / 2 - e[0] / 2); d.olsun(Math.abs(k) <= 2, e[0] + " piksel genişliğinde bir ekranda liste ortadan " + Math.abs(k) + " piksel kaymış. Sütunun kendisine rxy(0.5, 0.2) ve anchor(0.5, 0) ver."); }); });
```

## Yüksekliği unutursan
Bu, panel yazan herkesin en az bir kez düştüğü tuzak:

```javascript
liste.button("Ekmek").id("ekmek");
```

Yükseklik yazılmamış. Oyuncu ekranda ne görür?

```secenek
- [ ] Yirmi piksel yüksekliğinde normal bir düğme; Mappet boş bırakılanı kendi doldurur. :: Mappet boş bırakılan yüksekliği 0 sayar. Kendiliğinden ölçü alan tek bileşen `text`tir.
- [x] Yalnız "Ekmek" yazısını; zemini yoktur ve basılamaz. :: Doğru. Yüksekliği 0 olan düğmenin yazısı çizilir ama tıklanacak yeri yoktur. Sıradaki bileşen de onun üstüne biner.
- [ ] Hiçbir şey; script kırmızı hata verip durur. :: Hata yazmaz, bu yüzden bulması zordur. Basılmayan bir düğme görünce önce `.h()` var mı diye bak.
```

## Yan yana: satır
bravo: Yazı, düğmelerden kalan yerin hepsini aldı. Ekran büyürse o da büyür.

Alt çubukta solda bakiye, sağda iki düğme olsun:

```javascript
var alt = ui.row(4);
alt.getCurrent().rx(0.5).ry(1, -28).rw(1, -16).h(20).anchor(0.5, 0);
```

`ry` ve `rw` ikinci bir sayı alır: önce **oran**, sonra **piksel payı**.

- `ry(1, -28)`: ekranın en altı, oradan 28 piksel yukarı.
- `rw(1, -16)`: ekranın bütün genişliği, eksi 16 piksel. İki yanda 8'er piksel boşluk kalır.

Satırın içindekilere genişlik yazarsan o kadar yer alırlar. Yazmadıkların **kalan yeri paylaşır**.

Bir tuzak var: satırın ve sütunun içinde **oran geçmez**. `rw(0.3)` satırın yüzde otuzu demek değildir, Mappet onu yok sayar. İçeride `w` ve `h` ile piksel yaz.

```gorev
1. Ekranın altına bir satır aç: üst kenarı ekranın dibinden 28 piksel yukarıda (`ry(1, -28)`), ekrandan 16 piksel dar (`rw(1, -16)`), 20 piksel yüksek ve ortada.
2. İçine sırayla koy: `Bakiye: 120 altın` yazan bir `label`, id'si `al` olan **Al** düğmesi, id'si `kapat` olan **Kapat** düğmesi.
3. İki düğme de 50 piksel geniş olsun. Yazıya genişlik verme, `labelAnchor(0, 0.5)` ile dikeyde ortala.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var alt = ui.row(4);


    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (p.getUIContext().getLast() === "kapat")
    {
        p.closeUI();
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var alt = ui.row(4);

    alt.getCurrent().rx(0.5).ry(1, -28).rw(1, -16).h(20).anchor(0.5, 0);

    alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);
    alt.button("Al").id("al").w(50);
    alt.button("Kapat").id("kapat").w(50);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (p.getUIContext().getLast() === "kapat")
    {
        p.closeUI();
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var alt = ui.row(4);

    alt.getCurrent().x(8).ry(1, -28).rw(1, -16).h(20);

    alt.label("Bakiye: 120 altın").h(20).labelAnchor(0, 0.5);
    alt.button("Al").id("al").wh(50, 20);
    alt.button("Kapat").id("kapat").wh(50, 20);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var alt = ui.row(4);

    alt.getCurrent().xy(8, 212).wh(411, 20);

    alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);
    alt.button("Al").id("al").w(50);
    alt.button("Kapat").id("kapat").w(50);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var alt = ui.row(4);

    alt.getCurrent().rx(0.5).ry(1, -28).rw(1, -16).h(20).anchor(0.5, 0);

    alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);
    alt.button("Al").id("al").rw(0.12);
    alt.button("Kapat").id("kapat").rw(0.12);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var alt = ui.row(4);

    alt.getCurrent().rx(0.5).ry(1).rw(1, -16).h(20).anchor(0.5, 0);

    alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);
    alt.button("Al").id("al").w(50);
    alt.button("Kapat").id("kapat").w(50);

    p.openUI(ui);
}

function handler(c)
{
}
```

```ipucu
Çubuk görünmüyorsa ekranın altına taşmıştır. `ry(1, -28)` içindeki eksi 28 onu yukarı çeker.
```

```denetim
function bak(d, W, H) { d.temizle(); d.calistir(); var u = d.pencere(null, W, H); d.olsun(u.varMi("Bakiye: 120 altın"), "\"Bakiye: 120 altın\" yazısı yok."); ["al", "kapat"].forEach(function (id) { d.olsun(u.bul(id), "Pencerede id'si \"" + id + "\" olan bir düğme yok."); }); return u; }
dene("Yazı solda, düğmeler sağda", function (d) { var u = bak(d, 427, 240), y = u.yer("Bakiye: 120 altın"), a = u.yer("al"), k = u.yer("kapat"); d.olsun(y.x < a.x && a.x < k.x, "Soldan sağa sıra Bakiye, Al, Kapat olmalı. Satır, eklediğin sırayla dizer."); d.olsun(!u.binen(), "Üst üste binenler var: " + u.binen() + "."); });
dene("Düğmeler 50 piksel", function (d) { var u = bak(d, 427, 240); ["al", "kapat"].forEach(function (id) { var g = u.yer(id).w; d.olsun(g === 50, "\"" + id + "\" düğmesi " + g + " piksel geniş; 50 bekleniyordu. Satırın içinde genişliği w(50) ile yaz."); }); });
dene("Küçük ekranda da altta duruyor", function (d) { [[427, 240], [320, 180], [640, 360]].forEach(function (e) { var u = bak(d, e[0], e[1]), k = u.yer("kapat"); d.olsun(k.x + k.w <= e[0] && k.y + k.h <= e[1], e[0] + " x " + e[1] + " bir ekranda Kapat düğmesi dışarıda kalıyor. Yeri rx, ry, rw ile ekrana göre ver."); d.olsun(k.y > e[1] * 0.8, e[0] + " x " + e[1] + " bir ekranda çubuk altta değil, yukarıdan " + k.y + " pikselde."); }); });
```

## Izgara: vitrin
bravo: Yirmi eşya, tek döngü, beş sütun. Hiç x ya da y hesaplamadın.

```javascript
var vitrin = ui.grid(4);
vitrin.getCurrent().items(5).rxy(0.5, 0.15).w(196).anchor(0.5, 0);
```

`items(5)` bir sıraya beş göz koyar. Yazmazsan ızgara **iki** sütunlu olur. Göze yükseklik vermezsen ızgara onu kare yapar.

Eşya göstermek için `item` bileşeni var:

```javascript
vitrin.item(mappet.createItem("minecraft:bread")).enabled(false);
```

`enabled(false)` gerekli. `item` aslında oyuncunun kendi envanterinden eşya **seçmesi** içindir; tıklanınca envanter açılır. Vitrinde seçim yok, o yüzden kapatırsın. Kapalı eşya gözü soluklaşmaz, aynı görünür.

```gorev
`ESYALAR` tablosundaki yirmi eşyayı beş sütunlu bir ızgaraya diz. Izgara 196 piksel geniş olsun, ortada dursun. Gözlere tıklanmasın.
```

```baslangic
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();


    p.openUI(ui);
}

function handler(c)
{
}
```

```cozum
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.grid(4);

    vitrin.getCurrent().items(5).rxy(0.5, 0.15).w(196).anchor(0.5, 0);

    for (var i = 0; i < ESYALAR.length; i++)
    {
        vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i])).enabled(false);
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.grid(4);

    vitrin.getCurrent().rxy(0.5, 0.15).w(196).anchor(0.5, 0);

    for (var i = 0; i < ESYALAR.length; i++)
    {
        vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i])).enabled(false);
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.grid(4);

    vitrin.getCurrent().items(5).rxy(0.5, 0.15).w(196).anchor(0.5, 0);

    for (var i = 0; i < ESYALAR.length; i++)
    {
        vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i]));
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```ipucu
Tabloda eşyanın kısa adı var. `createItem` için başına `"minecraft:"` ekle.
```

```denetim
dene("Yirmi eşya da vitrinde", function (d) { d.calistir(); var l = d.pencere().turden("item"); d.olsun(l.length === 20, "Pencerede " + l.length + " eşya gözü var; tabloda 20 eşya duruyor."); l.forEach(function (g, i) { d.olsun(g.n.esya, (i + 1) + ". göz boş. createItem \"minecraft:bread\" gibi tam ad ister."); }); });
dene("Bir sırada beş göz", function (d) { d.calistir(); var l = d.pencere().turden("item"); d.olsun(l.length, "Pencerede eşya gözü yok."); var y = l[0].y, n = l.filter(function (g) { return g.y === y; }).length; d.olsun(n === 5, "İlk sırada " + n + " göz var. Sütun sayısını items(5) belirler."); d.olsun(l[0].w === l[0].h && l[0].w >= 16, "Gözler " + l[0].w + " x " + l[0].h + " piksel; kare ve en az 16 piksel olmalı."); });
dene("Vitrin ortada, gözler tıklanmıyor", function (d) { d.calistir(); var u = d.pencere(), l = u.turden("item"); d.olsun(l.length > 4, "Pencerede " + l.length + " eşya gözü var."); var k = (l[0].x + l[4].x + l[4].w) / 2 - 213; d.olsun(Math.abs(k) <= 3, "Vitrin ortadan " + Math.abs(Math.round(k)) + " piksel kaymış."); d.olsun(l.every(function (g) { return !g.acik; }), "Eşya gözleri tıklanıyor; oyuncu kendi envanterinden eşya seçebiliyor. enabled(false) ekle."); });
```

## Sığmayanı kaydır
bravo: Kırk eşya küçük bir kutuda. Fare tekerleğiyle ya da parmağınla kaydırıp gör.

Pazar büyüdü, tabloda artık kırk eşya var. Hepsi ekrana sığmıyor. Vitrinini **kaydırılan bir sütunun** içine koyarsın:

```javascript
var kutu = ui.column(0);
kutu.getCurrent().rxy(0.5, 0.15).wh(200, 130).anchor(0.5, 0).scroll();

var vitrin = kutu.grid(4);
```

`scroll()` kutunun boyunu sabitler; içindekiler taşınca kaydırma açılır.

İki tuzak var:

- `scroll()` ızgaranın kendisine yazılırsa **kaydırmaz**. Izgaranın boyu her zaman içindekiler kadardır, hiç taşmaz. Kaydırmayı dıştaki sütuna yaz.
- Kaydırılan sütunun içinde ızgaranın gözlerine **yükseklik ver**. Vermezsen sütun, ızgaranın boyunu yanlış ölçer ve alttaki eşyalara inemezsin.

```gorev
1. 200 x 130 piksellik, kaydırılan bir sütun aç.
2. Beş sütunlu ızgarayı onun içine koy.
3. Her göze `h(36)` ver.
```

```baslangic
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather",
    "bone", "bucket", "map", "melon", "leather", "shears", "redstone", "slime_ball", "potion", "writable_book",
    "torch", "chest", "hopper", "lever", "anvil", "sign", "iron_helmet", "iron_boots", "gold_nugget", "ender_pearl"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.grid(4);

    vitrin.getCurrent().items(5).rxy(0.5, 0.15).w(196).anchor(0.5, 0);

    for (var i = 0; i < ESYALAR.length; i++)
    {
        vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i])).enabled(false);
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```cozum
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather",
    "bone", "bucket", "map", "melon", "leather", "shears", "redstone", "slime_ball", "potion", "writable_book",
    "torch", "chest", "hopper", "lever", "anvil", "sign", "iron_helmet", "iron_boots", "gold_nugget", "ender_pearl"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(0);

    kutu.getCurrent().rxy(0.5, 0.15).wh(200, 130).anchor(0.5, 0).scroll();

    var vitrin = kutu.grid(4);

    vitrin.getCurrent().items(5);

    for (var i = 0; i < ESYALAR.length; i++)
    {
        vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i])).enabled(false).h(36);
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather",
    "bone", "bucket", "map", "melon", "leather", "shears", "redstone", "slime_ball", "potion", "writable_book",
    "torch", "chest", "hopper", "lever", "anvil", "sign", "iron_helmet", "iron_boots", "gold_nugget", "ender_pearl"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.grid(4);

    vitrin.getCurrent().items(5).rxy(0.5, 0.15).wh(200, 130).anchor(0.5, 0).scroll();

    for (var i = 0; i < ESYALAR.length; i++)
    {
        vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i])).enabled(false).h(36);
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",
    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather",
    "bone", "bucket", "map", "melon", "leather", "shears", "redstone", "slime_ball", "potion", "writable_book",
    "torch", "chest", "hopper", "lever", "anvil", "sign", "iron_helmet", "iron_boots", "gold_nugget", "ender_pearl"];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(0);

    kutu.getCurrent().rxy(0.5, 0.15).wh(200, 130).anchor(0.5, 0).scroll();

    var vitrin = kutu.grid(4);

    vitrin.getCurrent().items(5);

    for (var i = 0; i < ESYALAR.length; i++)
    {
        vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i])).enabled(false);
    }

    p.openUI(ui);
}

function handler(c)
{
}
```

```ipucu
Zincir şöyle: `ui` içinde `kutu`, `kutu` içinde `vitrin`, `vitrin` içinde eşyalar. Yer ve boyut yalnız `kutu`ya yazılır.
```

```denetim
dene("Kırk eşya da pencerede", function (d) { d.calistir(); var l = d.pencere().turden("item"); d.olsun(l.length === 40, "Pencerede " + l.length + " eşya gözü var; tabloda 40 eşya duruyor."); });
dene("Vitrin küçük kutunun içinde", function (d) { d.calistir(); var u = d.pencere(); d.olsun(!u.liste.some(function (a) { return a.n.yon === "izgara" && a.n.kaydir; }), "scroll() ızgaranın kendisine yazılmış. Izgara içindekiler kadar uzar, hiç kaydırmaz; onu saran sütuna yaz."); d.olsun(!u.tasan.length, u.tasan.length + " eşya ekranın dışına taşıyor ve kaydırma yok. scroll() ızgarayı saran sütuna yazılmalı."); });
dene("En alttaki eşyaya inilebiliyor", function (d) { d.calistir(); var u = d.pencere(), n = u.turden("item").filter(function (g) { return !u.gorulur(g); }).length; d.olsun(!n, "Kutu sonuna kadar kaydırıldı, " + n + " eşya hâlâ görünmüyor. Gözlere h(36) ver ki ızgaranın boyu doğru ölçülsün."); });
```

## Üç parçalı pencere
bravo: Başlık üstte, çubuk altta, arası listenin. Bütün mağaza pencereleri bu kalıpla kurulur.

Parçaları birleştir. Önce boş bir **çerçeve** açarsın: `ui.layout()`. İçine koyduğun her şey, ekrana değil çerçeveye göre yerleşir.

```javascript
var cerceve = ui.layout();
cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.6, 0.9).anchor(0.5, 0.5);
```

| Parça | Yeri | Boyu |
| --- | --- | --- |
| Başlık | en üst | 20 piksel |
| Liste | üstten 24 piksel aşağı | kalan yer: `rh(1, -48)` |
| Alt çubuk | `ry(1, -20)` | 20 piksel |

Listenin boyu `rh(1, -48)`: çerçevenin tamamı, eksi başlık ve çubuk için 48 piksel. Ekran büyüdükçe yalnız liste büyür.

```gorev
1. Çerçeveyi aç, başlığı (`Pazar`) koy.
2. Ürün düğmelerini kaydırılan bir sütuna diz: `y(24)`, `rw(1)`, `rh(1, -48)`, `scroll()`. Düğmeler `h(18)`, id'leri tablodaki `id`.
3. En alta satır aç: `ry(1, -20)`, `rw(1)`, `h(20)`. İçine `Bakiye: 120 altın` yazısını ve id'si `kapat` olan 50 piksellik **Kapat** düğmesini koy.
```

```baslangic
var URUNLER = [
    { id: "ekmek", ad: "Ekmek" }, { id: "elma", ad: "Elma" }, { id: "havuc", ad: "Havuç" },
    { id: "komur", ad: "Kömür" }, { id: "demir", ad: "Demir" }, { id: "elmas", ad: "Elmas" },
    { id: "kilic", ad: "Kılıç" }, { id: "kazma", ad: "Kazma" }, { id: "yay", ad: "Yay" },
    { id: "ok", ad: "Ok" }, { id: "pusula", ad: "Pusula" }, { id: "harita", ad: "Harita" }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.6, 0.9).anchor(0.5, 0.5);
    cerceve.label("§lPazar").rw(1).h(20).labelAnchor(0.5, 0.5);


    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (p.getUIContext().getLast() === "kapat")
    {
        p.closeUI();
    }
}
```

```cozum
var URUNLER = [
    { id: "ekmek", ad: "Ekmek" }, { id: "elma", ad: "Elma" }, { id: "havuc", ad: "Havuç" },
    { id: "komur", ad: "Kömür" }, { id: "demir", ad: "Demir" }, { id: "elmas", ad: "Elmas" },
    { id: "kilic", ad: "Kılıç" }, { id: "kazma", ad: "Kazma" }, { id: "yay", ad: "Yay" },
    { id: "ok", ad: "Ok" }, { id: "pusula", ad: "Pusula" }, { id: "harita", ad: "Harita" }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.6, 0.9).anchor(0.5, 0.5);
    cerceve.label("§lPazar").rw(1).h(20).labelAnchor(0.5, 0.5);

    var liste = cerceve.column(2);

    liste.getCurrent().y(24).rw(1).rh(1, -48).scroll();

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);
    }

    var alt = cerceve.row(4);

    alt.getCurrent().ry(1, -20).rw(1).h(20);
    alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);
    alt.button("Kapat").id("kapat").w(50);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (p.getUIContext().getLast() === "kapat")
    {
        p.closeUI();
    }
}
```

```yanlis
var URUNLER = [
    { id: "ekmek", ad: "Ekmek" }, { id: "elma", ad: "Elma" }, { id: "havuc", ad: "Havuç" },
    { id: "komur", ad: "Kömür" }, { id: "demir", ad: "Demir" }, { id: "elmas", ad: "Elmas" },
    { id: "kilic", ad: "Kılıç" }, { id: "kazma", ad: "Kazma" }, { id: "yay", ad: "Yay" },
    { id: "ok", ad: "Ok" }, { id: "pusula", ad: "Pusula" }, { id: "harita", ad: "Harita" }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.6, 0.9).anchor(0.5, 0.5);
    cerceve.label("§lPazar").rw(1).h(20).labelAnchor(0.5, 0.5);

    var liste = cerceve.column(2);

    liste.getCurrent().y(24).rw(1);

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);
    }

    var alt = cerceve.row(4);

    alt.getCurrent().ry(1, -20).rw(1).h(20);
    alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);
    alt.button("Kapat").id("kapat").w(50);

    p.openUI(ui);
}

function handler(c)
{
}
```

```yanlis
var URUNLER = [
    { id: "ekmek", ad: "Ekmek" }, { id: "elma", ad: "Elma" }, { id: "havuc", ad: "Havuç" },
    { id: "komur", ad: "Kömür" }, { id: "demir", ad: "Demir" }, { id: "elmas", ad: "Elmas" },
    { id: "kilic", ad: "Kılıç" }, { id: "kazma", ad: "Kazma" }, { id: "yay", ad: "Yay" },
    { id: "ok", ad: "Ok" }, { id: "pusula", ad: "Pusula" }, { id: "harita", ad: "Harita" }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.6, 0.9).anchor(0.5, 0.5);
    cerceve.label("§lPazar").rw(1).h(20).labelAnchor(0.5, 0.5);

    var liste = cerceve.column(2);

    liste.getCurrent().y(24).rw(1).h(168).scroll();

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);
    }

    var alt = cerceve.row(4);

    alt.getCurrent().ry(1, -20).rw(1).h(20);
    alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);
    alt.button("Kapat").id("kapat").w(50);

    p.openUI(ui);
}

function handler(c)
{
}
```

```ipucu
Listeyi `ui.column` ile değil `cerceve.column` ile aç. O zaman `rw(1)` ekranın değil çerçevenin genişliği olur.
```

```ipucu
Liste alt çubuğun üstüne taşıyorsa boyu sabit kalmıştır. `rh(1, -48)` ekranla birlikte küçülür.
```

```denetim
function ac(d, W, H) { d.temizle(); d.calistir(); return d.pencere(null, W, H); }
function kutu(u) { return u.liste.filter(function (a) { return a.n.tur === "layout" && a.n.kaydir; })[0]; }
function liste(d, u) { d.olsun(kutu(u), "Kaydırılan bir sütun yok. Listeye scroll() ekle."); return kutu(u); }
dene("Üç parça da yerinde", function (d) { var u = ac(d, 427, 240); d.olsun(u.varMi("Pazar"), "\"Pazar\" başlığı yok."); d.olsun(u.bul("kapat"), "Alt çubukta id'si \"kapat\" olan bir düğme yok."); d.olsun(u.varMi("Bakiye: 120 altın"), "Alt çubukta \"Bakiye: 120 altın\" yazmıyor."); d.al("URUNLER").forEach(function (x) { d.olsun(u.bul(x.id), x.ad + " düğmesi listede yok."); }); d.olsun(kutu(u), "Liste kaydırılmıyor; on iki ürün küçük ekrana sığmaz. Sütuna scroll() ekle."); });
dene("Parçalar üst üste binmiyor", function (d) { [[427, 240], [320, 180], [640, 360]].forEach(function (e) { var u = ac(d, e[0], e[1]), l = liste(d, u), b = u.yer("Pazar"), k = u.yer("kapat"), ek = e[0] + " x " + e[1] + " bir ekranda "; d.olsun(b.y + b.h <= l.y, ek + "liste başlığın üstüne biniyor."); d.olsun(l.y + l.h <= k.y, ek + "liste alt çubuğun üstüne " + (l.y + l.h - k.y) + " piksel taşıyor. Boyunu rh(1, -48) ile ver."); d.olsun(k.y + k.h <= e[1] && k.x + k.w <= e[0], ek + "Kapat düğmesi dışarıda kalıyor."); }); });
dene("Son ürüne kaydırıp basılıyor", function (d) { ac(d, 320, 180); d.olsun(d.tikla("harita"), "Harita'ya basılamadı: " + d.neden + "."); });
dene("Ekran büyüyünce liste de büyüyor", function (d) { var a = liste(d, ac(d, 427, 240)).h, b = liste(d, ac(d, 640, 360)).h; d.olsun(b > a + 60, "Liste 240 piksellik ekranda " + a + ", 360 piksellik ekranda " + b + " piksel. Boşa kalan yer listeye gitmeli."); });
```

## Zor hali: solda liste, sağda ayrıntı
bravo: Soldan seç, sağda oku. Marketin iskeleti hazır; geriye satmak kaldı.

Çerçeveyi ikiye böl. Sol yarıda liste, sağ yarıda seçilen ürünün adı ve fiyatı dursun.

Açık penceredeki bir yazıyı değiştirmek için handler'da bileşeni id'siyle bulursun:

```javascript
ctx.get("ad").label("Elmas");
```

Pencere kapanmaz, yalnız o yazı değişir. Bunun için yazının da bir **id'si** olmalı.

```gorev
1. Liste sütununu daralt: `rw(0.45)`.
2. Sağ yarıya ikinci bir sütun aç: `rx(0.5)`, `y(24)`, `rw(0.5)`. İçine `ad` ve `fiyat` id'li, `h(12)` yüksekliğinde iki `label` koy.
3. Handler'da basılan ürünü tabloda bul, adını ve `Fiyat: 90 altın` biçiminde fiyatını sağa yaz.
```

```baslangic
var URUNLER = [
    { id: "ekmek", ad: "Ekmek", fiyat: 4 }, { id: "elma", ad: "Elma", fiyat: 6 }, { id: "havuc", ad: "Havuç", fiyat: 3 },
    { id: "komur", ad: "Kömür", fiyat: 8 }, { id: "demir", ad: "Demir", fiyat: 20 }, { id: "elmas", ad: "Elmas", fiyat: 90 },
    { id: "kilic", ad: "Kılıç", fiyat: 60 }, { id: "kazma", ad: "Kazma", fiyat: 55 }, { id: "yay", ad: "Yay", fiyat: 45 },
    { id: "ok", ad: "Ok", fiyat: 2 }, { id: "pusula", ad: "Pusula", fiyat: 30 }, { id: "harita", ad: "Harita", fiyat: 25 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.8, 0.9).anchor(0.5, 0.5);
    cerceve.label("§lPazar").rw(1).h(20).labelAnchor(0.5, 0.5);

    var liste = cerceve.column(2);

    liste.getCurrent().y(24).rw(1).rh(1, -24).scroll();

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

}
```

```cozum
var URUNLER = [
    { id: "ekmek", ad: "Ekmek", fiyat: 4 }, { id: "elma", ad: "Elma", fiyat: 6 }, { id: "havuc", ad: "Havuç", fiyat: 3 },
    { id: "komur", ad: "Kömür", fiyat: 8 }, { id: "demir", ad: "Demir", fiyat: 20 }, { id: "elmas", ad: "Elmas", fiyat: 90 },
    { id: "kilic", ad: "Kılıç", fiyat: 60 }, { id: "kazma", ad: "Kazma", fiyat: 55 }, { id: "yay", ad: "Yay", fiyat: 45 },
    { id: "ok", ad: "Ok", fiyat: 2 }, { id: "pusula", ad: "Pusula", fiyat: 30 }, { id: "harita", ad: "Harita", fiyat: 25 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.8, 0.9).anchor(0.5, 0.5);
    cerceve.label("§lPazar").rw(1).h(20).labelAnchor(0.5, 0.5);

    var liste = cerceve.column(2);

    liste.getCurrent().y(24).rw(0.45).rh(1, -24).scroll();

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);
    }

    var bilgi = cerceve.column(6);

    bilgi.getCurrent().rx(0.5).y(24).rw(0.5);
    bilgi.label("Bir ürün seç").id("ad").h(12);
    bilgi.label("").id("fiyat").h(12);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed())
    {
        return;
    }

    for (var i = 0; i < URUNLER.length; i++)
    {
        if (URUNLER[i].id === ctx.getLast())
        {
            ctx.get("ad").label("§l" + URUNLER[i].ad);
            ctx.get("fiyat").label("Fiyat: " + URUNLER[i].fiyat + " altın");
        }
    }
}
```

```yanlis
var URUNLER = [
    { id: "ekmek", ad: "Ekmek", fiyat: 4 }, { id: "elma", ad: "Elma", fiyat: 6 }, { id: "havuc", ad: "Havuç", fiyat: 3 },
    { id: "komur", ad: "Kömür", fiyat: 8 }, { id: "demir", ad: "Demir", fiyat: 20 }, { id: "elmas", ad: "Elmas", fiyat: 90 },
    { id: "kilic", ad: "Kılıç", fiyat: 60 }, { id: "kazma", ad: "Kazma", fiyat: 55 }, { id: "yay", ad: "Yay", fiyat: 45 },
    { id: "ok", ad: "Ok", fiyat: 2 }, { id: "pusula", ad: "Pusula", fiyat: 30 }, { id: "harita", ad: "Harita", fiyat: 25 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.8, 0.9).anchor(0.5, 0.5);

    var liste = cerceve.column(2);

    liste.getCurrent().y(24).rw(1).rh(1, -24).scroll();

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);
    }

    var bilgi = cerceve.column(6);

    bilgi.getCurrent().rx(0.5).y(24).rw(0.5);
    bilgi.label("Bir ürün seç").id("ad").h(12);
    bilgi.label("").id("fiyat").h(12);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    for (var i = 0; i < URUNLER.length; i++)
    {
        if (URUNLER[i].id === ctx.getLast())
        {
            ctx.get("ad").label(URUNLER[i].ad);
            ctx.get("fiyat").label("Fiyat: " + URUNLER[i].fiyat + " altın");
        }
    }
}
```

```yanlis
var URUNLER = [
    { id: "ekmek", ad: "Ekmek", fiyat: 4 }, { id: "elma", ad: "Elma", fiyat: 6 }, { id: "havuc", ad: "Havuç", fiyat: 3 },
    { id: "komur", ad: "Kömür", fiyat: 8 }, { id: "demir", ad: "Demir", fiyat: 20 }, { id: "elmas", ad: "Elmas", fiyat: 90 },
    { id: "kilic", ad: "Kılıç", fiyat: 60 }, { id: "kazma", ad: "Kazma", fiyat: 55 }, { id: "yay", ad: "Yay", fiyat: 45 },
    { id: "ok", ad: "Ok", fiyat: 2 }, { id: "pusula", ad: "Pusula", fiyat: 30 }, { id: "harita", ad: "Harita", fiyat: 25 }
];

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var cerceve = ui.layout();

    cerceve.getCurrent().rxy(0.5, 0.5).rwh(0.8, 0.9).anchor(0.5, 0.5);

    var liste = cerceve.column(2);

    liste.getCurrent().y(24).rw(0.45).rh(1, -24).scroll();

    for (var i = 0; i < URUNLER.length; i++)
    {
        liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);
    }

    var bilgi = cerceve.column(6);

    bilgi.getCurrent().rx(0.5).y(24).rw(0.5);
    bilgi.label("Bir ürün seç").id("ad").h(12);
    bilgi.label("").h(12);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    for (var i = 0; i < URUNLER.length; i++)
    {
        if (URUNLER[i].id === ctx.getLast())
        {
            ctx.get("ad").label(URUNLER[i].ad);
        }
    }
}
```

```ipucu
`rx(0.5)` sağ sütunu çerçevenin ortasından başlatır. İkisi de `y(24)` ile başlığın altından başlar.
```

```ipucu
`ctx.get("fiyat")` boş dönüyorsa o yazının id'si yoktur.
```

```denetim
dene("Liste solda, ayrıntı sağda", function (d) { [[427, 240], [320, 180]].forEach(function (e) { d.temizle(); d.calistir(); var u = d.pencere(null, e[0], e[1]), l = u.yer("ekmek"), a = u.yer("ad"); d.olsun(l.x + l.w <= a.x, e[0] + " piksel genişliğinde bir ekranda liste, ayrıntının altına " + (l.x + l.w - a.x) + " piksel giriyor. Listeyi rw(0.45) ile daralt."); }); });
dene("Seçilen ürünün adı ve fiyatı yazıyor", function (d) { d.calistir(); d.al("URUNLER").slice(3, 7).forEach(function (x) { d.olsun(d.tikla(x.id), x.ad + " düğmesine basılamadı: " + d.neden + "."); var u = d.pencere(), y = u.yazilar.join(" | "); d.olsun(u.yer("ad").n.goz.indexOf(x.ad) >= 0, x.ad + " seçildi ama sağda \"" + u.yer("ad").n.goz + "\" yazıyor."); d.olsun(new RegExp("Fiyat: " + x.fiyat + " alt").test(y), x.ad + " seçildi ama \"Fiyat: " + x.fiyat + " altın\" yazmıyor. fiyat id'li yazıyı güncelle."); }); });
dene("Son ürün de seçilebiliyor", function (d) { d.calistir(); d.pencere(null, 320, 180); d.olsun(d.tikla("harita"), "Harita'ya basılamadı: " + d.neden + "."); d.olsun(/Harita/.test(d.pencere().yer("ad").n.goz), "Harita seçildi ama sağdaki yazı değişmedi."); });
```

## Kendi oyununda yap
Mappet'te pencereyi fareyle çizip koda çeviren bir bölüm de var: **Arayüzler**. Kabaca yerleştirmek için iyidir, sonrasını kodda düzeltirsin.

```liste
- Panelde **Arayüzler** bölümünde `pazar` adlı bir kayıt açtım :: Sağdaki **Bileşen ekle** düğmesi bileşen listesini açar. Önce bir **Sütun**, sonra o seçiliyken içine düğme ekle.
- Bir düğmeye **Bileşen kimliği** yazdım :: Koddaki `.id("...")` ile aynı şeydir. Boş bırakılırsa basıldığı haber verilmez.
- **Oyunda aç** ile gerçek boyunu gördüm :: Komutla da açılır: `/mp ui open @p pazar`.
- **Üretilen arayüz scriptini kopyala** ile kodu aldım :: Panodaki kodu **Scriptler** bölümünde yeni bir scripte yapıştır. `rx`, `rw`, `column` satırlarını tanıyacaksın.
- Kendi üç parçalı pencerem açıkken oyun penceresini küçülttüm :: Bir parça taşıyorsa ölçüsü piksel kalmıştır. Seçeneklerdeki arayüz ölçeğini büyüterek de deneyebilirsin.
```

## Son

- `column` alt alta, `row` yan yana, `grid` ızgara dizer. Rafın içine `liste.button(...)` ile koyarsın, rafın yerini ve boyunu `liste.getCurrent()` ile verirsin.
- Rafın içinde `w` ve `h` geçer, `rw` ve `rh` geçmez. Yüksekliği unutulan düğmeye basılamaz.
- `rw(1, -16)` oran ve paydır: tamamı, eksi 16 piksel.
- Kaydırmayı ızgaraya değil, onu saran sütuna yaz.

Pencerende şimdilik yazı, düğme ve eşya var. Sıradaki derste geri kalanlarla tanışacaksın: yazı kutusu, anahtar, sayı alanı, liste, dönen morph ve ilerleme çubuğu.
