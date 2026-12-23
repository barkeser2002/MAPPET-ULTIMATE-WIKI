# Grafik: kendi panelini çiz
slug: grafik-ciz
seviye: zor
bolum: Arayüz
sure: 15
simge: map
ozet: Dikdörtgen, gölge, geçiş ve kendi resminle kart çiz; üstüne gelince parlasın, tıklanınca iş görsün.
hedef: Ahşap çerçeveli bir market kartı çizecek, onu tek fonksiyona alıp altı ürünü tek döngüyle dizeceksin.

Şimdiye kadar Mappet'in hazır parçalarını kullandın: düğme, yazı, liste. Hepsi aynı mavi.

`ui.graphics()` sana boş bir **kâğıt** verir. Üstüne sırayla kutu, gölge, resim ve yazı koyarsın. Kolaj yapmak gibi: her yeni parça öncekilerin üstüne yapışır.

## Boş kâğıda ilk kutu
bravo: Baştaki ff "tam boyalı" demek. O olmadan boya şeffaftı.

Kâğıdın ölçüsü ve yeri öteki bileşenler gibi verilir. Çizerken yazdığın x ve y ise **kâğıdın sol üst köşesinden** sayılır.

```javascript
g.rect(x, y, en, boy, renk);
g.text("yazı", x, y, renk);
```

Renk dört parçadır: `0x` `ff` `8f` `ce` `3a`. Sırasıyla **saydamlık**, kırmızı, yeşil, mavi. İlk parça `00` ise boya yoktur, `80` yarı saydamdır, `ff` tam boyadır.

Tuzak: `0x8fce3a` yazınca ilk parça eksik kalır, Mappet onu `00` sayar. Hata çıkmaz, kutu görünmez. Yazıda bunu unutsan da olur, Minecraft yazıyı yine çizer.

```gorev
**Çalıştır**'a bas: yalnız yazı görünüyor. Zemini ve üstteki yeşil şeridi tam boyalı yap.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.rect(0, 0, 90, 60, 0x2a2b26);
    g.rect(0, 0, 90, 3, 0x8fce3a);
    g.text("Ekmek", 8, 10, 0xffffff);

    p.openUI(ui);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.rect(0, 0, 90, 60, 0xff2a2b26);
    g.rect(0, 0, 90, 3, 0xff8fce3a);
    g.text("Ekmek", 8, 10, 0xffffff);

    p.openUI(ui);
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.rect(0xff2a2b26).rwh(1, 1);
    g.rect(0xff8fce3a).rw(1).h(3);
    g.text("Ekmek", 8, 10, 0xffffff);

    p.openUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.rect(0, 0, 90, 60, 0x2a2b26ff);
    g.rect(0, 0, 90, 3, 0x8fce3aff);
    g.text("Ekmek", 8, 10, 0xffffff);

    p.openUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.rect(0xff2a2b26);
    g.rect(0, 0, 90, 3, 0xff8fce3a);
    g.text("Ekmek", 8, 10, 0xffffff);

    p.openUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.text("Ekmek", 8, 10, 0xffffff);
    g.rect(0, 0, 90, 60, 0xff2a2b26);
    g.rect(0, 0, 90, 3, 0xff8fce3a);

    p.openUI(ui);
}
```

```ipucu
`0x` ile sayının arasına `ff` ekle: `0xff2a2b26`.
```

```denetim
function yaz(n) { return "0x" + ("0000000" + (n >>> 0).toString(16)).slice(-8); }
function kose(d) { var b = d.pencere().turden("graphics")[0]; if (!b) d.olsun(false, "Pencerede ui.graphics() yok."); return b; }
dene("Zemin görünüyor", function (d) { d.calistir(); var k = kose(d), s = d.pencere().sekilde(k.x + 80, k.y + 50); d.olsun(s, "Kartın ortasında hiçbir şey görünmüyor. Rengin başındaki iki hane saydamlıktır, 00 boya yok demektir. Ölçüyü de verdin mi?"); d.olsun(s.renk >>> 0 === 0xff2a2b26, "Zeminin rengi " + yaz(s.renk) + " okundu, 0xff2a2b26 olmalıydı. Saydamlık en başta yazılır."); });
dene("Üstte yeşil şerit var", function (d) { d.calistir(); var k = kose(d), s = d.pencere().sekilde(k.x + 45, k.y + 1); d.olsun(s && s.renk >>> 0 === 0xff8fce3a, "Kartın üst kenarında 0xff8fce3a renkli şerit görünmeliydi, " + (s ? yaz(s.renk) + " görünüyor." : "bir şey görünmüyor.")); });
dene("Yazı en üstte", function (d) { d.calistir(); var k = kose(d), s = d.pencere().sekilde(k.x + 20, k.y + 14); d.olsun(s && s.tur === "text", "Ekmek yazısının üstünü başka bir şekil örtüyor. Yazıyı kutulardan sonra çiz."); });
```

## Yazı nereye gitti?
bravo: Kâğıda son yapışan en üstte durur.

Bir arkadaşın bu kartı çizdi. Kutu görünüyor, yazı görünmüyor. Hata da yok.

```javascript
g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
g.text("Ekmek", 8, 10, 0xffffff);
g.rect(0, 0, 90, 60, 0xff2a2b26);
```

```secenek
- [ ] Yazının rengine `ff` eklemek gerekir. :: Yazıda saydamlık eksikse Minecraft onu tam görünür sayar. Bu kural yalnız kutu ve resimler içindir.
- [ ] Gölge bütün kartı karartıyor. :: Gölge ilk satırda, yani en altta. Üstündeki kutu onu ortada kapatır, yalnız kenarlardan taşan kısmı görünür.
- [x] Kutu yazıdan sonra çizildiği için üstünü örtüyor. :: Sonra çizilen üstte durur. Sıra şöyle olmalı: gölge, zemin, resim, yazı, en son parlama.
- [ ] Yazı kartın dışına taşmış. :: 8, 10 kartın içinde. Dışarı taşsaydı da görünürdü: kâğıt kenarından kesmez.
```

## Ahşap çerçeve
bravo: Gölge altta, tahta döşendi, ortası yumuşak bir geçişle koyulaştı.
ortam: {"dokular": ["ahsap"]}

Sırada üç yeni araç var:

- `g.shadow(x, y, en, boy, renk, 0x00000000, 8)`: 8 piksel dışarı taşan gölge. İki renk alır: ortası ve silinip gittiği uç.
- `g.gradient(x, y, en, boy, üst, alt)`: yukarıdan aşağı renk geçişi.
- `g.image(resim, x, y, en, boy, 16, 16)`: resim. Sondaki iki sayı **resmin kendi ölçüsü**.

Resmi **Dokular** bölümüne yüklersin, adresini `mappet.texture("ahsap")` verir. Sunucudan oyunculara kendiliğinden iner.

Tuzak: 16'lık küçük bir resmi 90 piksellik alana koyarken son iki sayıyı yazmazsan resim **esner**, bulanık bir leke olur. Yazarsan yan yana **döşenir**, fayans gibi.

```gorev
1. Düz zeminin yerine sırayla şunları çiz: kartın altına gölge (rengi `0x88000000`, silindiği uç `0x00000000`, 8 piksel taşsın), bütün karta `ahsap` resmi, dört kenardan 4 piksel içeride geçiş.
2. Geçişin renkleri üstte `0xff3a3b34`, altta `0xff20211d`.
3. Yazılar en üstte kalsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.rect(0, 0, 90, 60, 0xff2a2b26);

    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.icon("favorite", 68, 8, 0xffffcc33);

    p.openUI(ui);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);

    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.icon("favorite", 68, 8, 0xffffcc33);

    p.openUI(ui);
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0x66000000, 0x00000000, 6).rwh(1, 1);
    g.image("mp.tex:ahsap.png", 16, 16).rwh(1, 1);
    g.gradient(0xff3a3b34, 0xff20211d).xy(4, 4).wh(82, 52);

    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.icon("favorite", 68, 8, 0xffffcc33);

    p.openUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);

    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.icon("favorite", 68, 8, 0xffffcc33);

    p.openUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);

    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.icon("favorite", 68, 8, 0xffffcc33);

    p.openUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI().background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image("ahsap", 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);

    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.icon("favorite", 68, 8, 0xffffcc33);

    p.openUI(ui);
}
```

```ipucu
İçerideki geçişin yeri 4, 4; eni 90 - 8 = 82, boyu 60 - 8 = 52. Sıra: `shadow`, `image`, `gradient`, sonra yazılar.
```

```denetim
function kose(d) { return d.pencere().turden("graphics")[0]; }
dene("Çerçeve ahşap ve döşeli", function (d) { d.calistir(); var k = kose(d), s = d.pencere().sekilde(k.x + 45, k.y + 2); d.olsun(s && s.tur === "image", "Kartın kenarında resim görünmeliydi, " + (s ? s.tur + " görünüyor." : "bir şey görünmüyor.")); d.olsun(s.resim === "mp.tex:ahsap.png", "Resmin adresi \"" + s.resim + "\". Dokular bölümündeki resmin adresini mappet.texture(\"ahsap\") verir."); d.olsun(s.tw === 16 && s.th === 16, "Resim " + s.tw + " x " + s.th + " ölçüsüyle seriliyor, yani esniyor. Son iki sayı resmin kendi ölçüsüdür: 16, 16."); });
dene("Gölge kartın altında, kenardan taşıyor", function (d) { d.calistir(); var l = d.pencere().cizim, g = l.filter(function (s) { return s.tur === "shadow"; })[0]; d.olsun(g && g.gorunur && g.yay > 0, "Kartın gölgesi görünmüyor."); d.olsun(l[0] === g, "Gölge " + (l.indexOf(g) + 1) + ". sırada çizilmiş, altındakileri karartıyor. En önce gölgeyi çiz."); });
dene("İçi geçişli, yazılar üstte", function (d) { d.calistir(); var k = kose(d), u = d.pencere(), s = u.sekilde(k.x + 50, k.y + 30); d.olsun(s && s.tur === "gradient", "Kartın ortasında geçiş görünmeliydi, " + (s ? s.tur : "hiçbir şey") + " görünüyor."); d.olsun(s.x === k.x + 4 && s.y === k.y + 4 && s.w === 82 && s.h === 52, "Geçiş dört kenardan 4 piksel içeride değil: yeri " + (s.x - k.x) + ", " + (s.y - k.y) + ", ölçüsü " + s.w + " x " + s.h + "."); d.olsun(s.renk >>> 0 === 0xff3a3b34 && s.renk2 >>> 0 === 0xff20211d, "Geçişin üst ya da alt rengi farklı. Önce üst: 0xff3a3b34, sonra alt: 0xff20211d."); var y = u.sekilde(k.x + 20, k.y + 14); d.olsun(y && y.tur === "text", "Ekmek yazısı görünmüyor, üstünü başka bir şekil örtüyor."); });
```

## Dokununca parlasın
bravo: Çizim yalnız resimdi. Üstüne serdiğin görünmez alan onu düğmeye çevirdi.
ortam: {"dokular": ["ahsap"]}

Çizdiğin şey tıklanmaz, kâğıdın handler'dan haberi yoktur. Üstüne **görünmez bir cam** koyarsın:

```javascript
ui.click().id("al_ekmek").xy(x, y).wh(90, 60);
```

Tıklanınca handler çalışır, `getLast()` "al_ekmek" olur.

Oyuncu bunun düğme olduğunu nereden bilecek? Fare üstüne gelince parlamalı. Bir şeklin sonuna `.hoverOnly()` yazarsan yalnız fare **o şeklin üstündeyken** çizilir. Beyazın çok saydamı iş görür: `0x33ffffff`.

Telefonda fare yoktur, orada karta dokunman yeter.

```gorev
1. En son şekil olarak bütün kartı kaplayan `0x33ffffff` bir kutu çiz, `hoverOnly` olsun.
2. Kartın tam üstüne `al_ekmek` kimlikli bir tıklama alanı koy.
3. `al_ekmek` tıklanınca `Ekmek seçildi` yaz, başka zaman yazma.
```

```baslangic
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.rect(0, 0, 90, 60, 0x33ffffff).hoverOnly();

    ui.click().id("al_ekmek").rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() === "al_ekmek")
    {
        p.send("Ekmek seçildi");
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.rect(0x40ffffff).rwh(1, 1).hoverOnly();

    ui.click().id("al_ekmek").rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed() || ctx.getLast() !== "al_ekmek")
    {
        return;
    }

    p.send("§aEkmek seçildi");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.rect(0, 0, 90, 60, 0x33ffffff);

    ui.click().id("al_ekmek").rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() === "al_ekmek")
    {
        p.send("Ekmek seçildi");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.rect(0, 0, 90, 60, 0xffffffff).hoverOnly();

    ui.click().id("al_ekmek").rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() === "al_ekmek")
    {
        p.send("Ekmek seçildi");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.rect(0, 0, 90, 60, 0x33ffffff).hoverOnly();

    ui.click().id("al_ekmek").rxy(0.5, 0.4).anchor(0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() === "al_ekmek")
    {
        p.send("Ekmek seçildi");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);

    g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);
    g.image(mappet.texture("ahsap"), 0, 0, 90, 60, 16, 16);
    g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 10, 10, 0xffffff);
    g.text("4 altın", 10, 42, 0xffcc33);
    g.rect(0, 0, 90, 60, 0x33ffffff).hoverOnly();

    ui.click().id("al_ekmek").rxy(0.5, 0.4).wh(90, 60);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() === "al_ekmek")
    {
        p.send("Ekmek seçildi");
    }
}
```

```ipucu
Tıklama alanının yeri kâğıdınkiyle birebir aynı olmalı: `rxy(0.5, 0.4).wh(90, 60).anchor(0.5)`.
```

```denetim
function kose(d) { return d.pencere().turden("graphics")[0]; }
dene("Fare gelince parlıyor, gidince sönüyor", function (d) { d.calistir(); var k = kose(d), u = d.pencere(), a = u.sekilde(k.x + 50, k.y + 30), b = u.sekilde(k.x + 50, k.y + 30, true); d.olsun(a && a.tur === "gradient", "Fare kartta değilken de parlama çiziliyor. Şeklin sonuna .hoverOnly() ekle."); d.olsun(b && b.ustunde, "Fare kartın üstündeyken parlayan bir şekil yok."); d.olsun((b.renk >>> 24) < 0x99, "Parlama kartı bembeyaz yapıyor, yazılar okunmuyor. Saydam bir beyaz kullan: 0x33ffffff."); });
dene("Tıklama alanı kartı tam kaplıyor", function (d) { d.calistir(); var k = kose(d), a = d.pencere().turden("click")[0]; d.olsun(a, "Pencerede ui.click() yok."); d.olsun(a.w === k.w && a.h === k.h, "Kart " + k.w + " x " + k.h + ", tıklama alanı " + a.w + " x " + a.h + " piksel."); d.olsun(a.x === k.x && a.y === k.y, "Tıklama alanı kartın " + (a.x - k.x) + " piksel sağında, " + (a.y - k.y) + " piksel altında duruyor. İkisine aynı yeri ver."); });
dene("Tıklayınca seçiliyor", function (d) { d.calistir(); d.tikla("al_ekmek"); d.olsun(d.gordu("Ekmek seçildi"), "Karta tıklandı ama \"Ekmek seçildi\" yazılmadı. " + d.neden); });
dene("Yalnız karta tıklayınca yazıyor", function (d) { d.calistir(); d.olsun(!d.gordu("Ekmek seçildi"), "Pencere açılır açılmaz \"Ekmek seçildi\" yazdı, daha karta tıklanmadı. O satır handler'ın içinde olmalı."); d.kapat(); d.olsun(!d.gordu("Ekmek seçildi"), "Karta hiç tıklanmadı, pencere kapanınca \"Ekmek seçildi\" yazdı. Handler her haberde çalışır; getLast() \"al_ekmek\" mi diye sor."); });
```

## Altı kart, tek fonksiyon
bravo: Altı kart, altı kopya kod değil: bir fonksiyon, bir tablo, bir döngü.
ortam: {"dokular": ["ahsap"]}

Aynı kartı altı kez kopyalarsan çerçeveyi değiştirmek altı iş olur. Bunun yerine kartı bir **fonksiyona** al: nereye ve hangi ürün, ikisini dışarıdan söyle.

Kartları dizmek için küçük bir hesap yeter. Üç sütunda:

- `i % 3` kaçıncı **sütun**: 0, 1, 2, 0, 1, 2
- `Math.floor(i / 3)` kaçıncı **satır**: 0, 0, 0, 1, 1, 1

Kartların hepsini `ui.layout()` kutusuna koyunca kutuyu ortalamak yeter, kartlar onunla gelir.

```gorev
1. `kart` fonksiyonunda ürünün adını, fiyatını (`4 altın` gibi) ve eşyasını göster; tıklama alanı `al_` + ürünün kimliği olsun.
2. `main`de altı ürünü 3 sütun, 2 satır diz. Sütun arası 80, satır arası 60 piksel.
3. Tıklanan ürünün adını `Elma seçildi` gibi yaz.
```

```baslangic
var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function kart(ui, x, y, urun)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    g.shadow(0, 0, 72, 52, 0x88000000, 0x00000000, 4);
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, 0xff3a3b34, 0xff20211d);
    g.text("Ekmek", 7, 7, 0xffffff);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 112).anchor(0.5);

    kart(vitrin, 0, 0, URUNLER[0]);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var son = p.getUIContext().getLast();

}
```

```cozum
var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function kart(ui, x, y, urun)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    g.shadow(0, 0, 72, 52, 0x88000000, 0x00000000, 4);
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, 0xff3a3b34, 0xff20211d);
    g.text(urun.ad, 7, 7, 0xffffff);
    g.text(urun.fiyat + " altın", 7, 38, 0xffcc33);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 112).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i]);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var son = p.getUIContext().getLast();

    URUNLER.forEach(function (u)
    {
        if (son === "al_" + u.id)
        {
            p.send(u.ad + " seçildi");
        }
    });
}
```

```baska
var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function kart(ui, x, y, urun)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    g.shadow(0, 0, 72, 52, 0x88000000, 0x00000000, 4);
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, 0xff3a3b34, 0xff20211d);
    g.text(urun.ad, 7, 7, 0xffffff);
    g.text(urun.fiyat + " altın", 7, 38, 0xffcc33);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 112).anchor(0.5);

    URUNLER.forEach(function (u, i)
    {
        var sutun = i % 3;
        var satir = (i - sutun) / 3;

        kart(vitrin, sutun * 80, satir * 60, u);
    });

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var son = p.getUIContext().getLast();

    for (var i = 0; i < URUNLER.length; i++)
    {
        if ("al_" + URUNLER[i].id === son)
        {
            p.send(URUNLER[i].ad + " seçildi");
        }
    }
}
```

```yanlis
var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function kart(ui, x, y, urun)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    g.shadow(0, 0, 72, 52, 0x88000000, 0x00000000, 4);
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, 0xff3a3b34, 0xff20211d);
    g.text(urun.ad, 7, 7, 0xffffff);
    g.text(urun.fiyat + " altın", 7, 38, 0xffcc33);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 112).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, (i / 3) * 60, URUNLER[i]);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var son = p.getUIContext().getLast();

    URUNLER.forEach(function (u)
    {
        if (son === "al_" + u.id)
        {
            p.send(u.ad + " seçildi");
        }
    });
}
```

```yanlis
var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function kart(ui, x, y, urun)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    g.shadow(0, 0, 72, 52, 0x88000000, 0x00000000, 4);
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, 0xff3a3b34, 0xff20211d);
    g.text(urun.ad, 7, 7, 0xffffff);
    g.text(urun.fiyat + " altın", 7, 38, 0xffcc33);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 112).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i]);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var son = p.getUIContext().getLast();

    URUNLER.forEach(function (u)
    {
        if (son === "al_" + u.id)
        {
            p.send(u.ad + " seçildi");
        }
    });
}
```

```yanlis
var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function kart(ui, x, y, urun)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    g.shadow(0, 0, 72, 52, 0x88000000, 0x00000000, 4);
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, 0xff3a3b34, 0xff20211d);
    g.text(urun.ad, 7, 7, 0xffffff);
    g.text(urun.fiyat + " altın", 7, 38, 0xffcc33);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al").xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 112).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i]);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var son = p.getUIContext().getLast();

    URUNLER.forEach(function (u)
    {
        if (son === "al")
        {
            p.send(u.ad + " seçildi");
        }
    });
}
```

```ipucu
Döngünün içi tek satır: `kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i]);` Kart fonksiyonunda eşyanın ve tıklama alanının yerine `x` ve `y` eklemeyi unutma.
```

```denetim
var AD = ["Ekmek", "Elma", "Biftek", "Ok", "Kılıç", "İnci"], ID = ["ekmek", "elma", "et", "ok", "kilic", "inci"];
dene("Altı kart üç sütun iki satır", function (d) { d.calistir(); var l = d.pencere().turden("graphics"); d.olsun(l.length === 6, "Ekranda " + l.length + " kart var, 6 olmalıydı."); var sol = l[0].x, ust = l[0].y; l.forEach(function (k, i) { var x = sol + (i % 3) * 80, y = ust + Math.floor(i / 3) * 60; d.olsun(k.x === x && k.y === y, (i + 1) + ". kart ilk kartın " + (k.x - sol) + " piksel sağında, " + (k.y - ust) + " piksel altında. " + (x - sol) + " ve " + (y - ust) + " olmalıydı."); }); });
dene("Her kartta kendi adı, fiyatı ve eşyası var", function (d) { d.calistir(); var u = d.pencere(); AD.forEach(function (a) { d.olsun(u.yazilar.indexOf(a) >= 0, "Ekranda \"" + a + "\" yazan kart yok. Yazıyı urun.ad'dan al."); }); ["4 altın", "3 altın", "40 altın"].forEach(function (a) { d.olsun(u.yazilar.indexOf(a) >= 0, "Ekranda \"" + a + "\" fiyatı yok."); }); var e = u.turden("item"); d.olsun(e.length === 6, "Ekranda " + e.length + " eşya var, 6 olmalıydı."); var k = u.turden("graphics"); e.forEach(function (x, i) { d.olsun(x.x >= k[i].x && x.x + x.w <= k[i].x + k[i].w && x.y >= k[i].y && x.y + x.h <= k[i].y + k[i].h, AD[i] + " kartının eşyası kartın dışında duruyor. Yerine x ve y ekle."); }); });
dene("Tıklanan ürün seçiliyor", function (d) { d.calistir(); var u = d.pencere(), k = u.turden("graphics"); ID.forEach(function (id, i) { d.temizle(); var n = u.noktada(k[i].x + 20, k[i].y + 25); d.olsun(n && n.id === "al_" + id, AD[i] + " kartına tıklanınca " + (n ? "\"" + n.id + "\" alanına basılıyor" : "hiçbir şey olmuyor") + ". \"al_" + id + "\" olmalıydı."); d.tikla("al_" + id); d.olsun(d.sohbet().length === 1 && d.gordu(AD[i] + " seçildi"), AD[i] + " kartına tıklandı, sohbette \"" + (d.sohbet().join(", ") || "hiçbir şey") + "\" var."); }); });
```

## Zor hali: koyu ve açık tema
bravo: Kart çizimi renkleri dışarıdan alınca, yeni tema yalnızca yeni bir satır.
ortam: {"dokular": ["ahsap"], "oyuncular": ["Ece"], "kontrol": ["paket"], "paketler": [["Ece temasını değiştirsin", {"tema": 2}, "tema", "Ece"]]}

Renkleri tabloya aldık: `TEMA.koyu` ve `TEMA.acik`. **Tema** düğmesine basınca kartlar yerinde yeniden boyanmalı.

Kâğıda bir kimlik verirsen açıkken de ulaşırsın. Yeniden çizmeden önce **eskiyi sil**:

```javascript
var g = ctx.get("kart_elma");

g.removeAll();     // kâğıt boşalır
g.rect(...);       // yeniden çiz
```

Silmezsen yeni çizim eskisinin üstüne eklenir. Ekranda fark görünmez ama her basışta kâğıt kalınlaşır, paket büyür.

```gorev
1. `boya` işe kâğıdı temizleyerek başlasın.
2. `tema` düğmesi oyuncunun defterindeki `tema` değerini `koyu` ile `acik` arasında değiştirsin ve altı kartı yeniden boyasın. Pencereyi baştan açma: kâğıtlara `kart_` + ürünün kimliği gibi bir kimlik ver, `ctx.get` ile ulaş.
3. Pencere, oyuncunun son temasıyla açılsın. Başkasının teması değişmesin.
```

```baslangic
var TEMA = {
    koyu: { ust: 0xff3a3b34, alt: 0xff20211d, yazi: 0xffffffff, fiyat: 0xffffcc33 },
    acik: { ust: 0xfffff6e0, alt: 0xffe2cfa6, yazi: 0xff6b4a22, fiyat: 0xffb05a00 }
};

var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function temasi(p)
{
    return p.getStates().getString("tema") === "acik" ? "acik" : "koyu";
}

function boya(g, urun, renk)
{
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, renk.ust, renk.alt);
    g.text(urun.ad, 7, 7, renk.yazi);
    g.text(urun.fiyat + " altın", 7, 38, renk.fiyat);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();
}

function kart(ui, x, y, urun, renk)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    boya(g, urun, renk);

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 136).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i], TEMA[temasi(p)]);
    }

    vitrin.button("Tema").id("tema").xy(80, 118).wh(72, 18);
    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() !== "tema")
    {
        return;
    }

}
```

```cozum
var TEMA = {
    koyu: { ust: 0xff3a3b34, alt: 0xff20211d, yazi: 0xffffffff, fiyat: 0xffffcc33 },
    acik: { ust: 0xfffff6e0, alt: 0xffe2cfa6, yazi: 0xff6b4a22, fiyat: 0xffb05a00 }
};

var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function temasi(p)
{
    return p.getStates().getString("tema") === "acik" ? "acik" : "koyu";
}

function boya(g, urun, renk)
{
    g.removeAll();
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, renk.ust, renk.alt);
    g.text(urun.ad, 7, 7, renk.yazi);
    g.text(urun.fiyat + " altın", 7, 38, renk.fiyat);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();
}

function kart(ui, x, y, urun, renk)
{
    var g = ui.graphics().id("kart_" + urun.id).xy(x, y).wh(72, 52);

    boya(g, urun, renk);

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 136).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i], TEMA[temasi(p)]);
    }

    vitrin.button("Tema").id("tema").xy(80, 118).wh(72, 18);
    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() !== "tema")
    {
        return;
    }

    p.getStates().setString("tema", temasi(p) === "koyu" ? "acik" : "koyu");

    URUNLER.forEach(function (u)
    {
        boya(ctx.get("kart_" + u.id), u, TEMA[temasi(p)]);
    });
}
```

```baska
var TEMA = {
    koyu: { ust: 0xff3a3b34, alt: 0xff20211d, yazi: 0xffffffff, fiyat: 0xffffcc33 },
    acik: { ust: 0xfffff6e0, alt: 0xffe2cfa6, yazi: 0xff6b4a22, fiyat: 0xffb05a00 }
};

var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function temasi(p)
{
    return p.getStates().getString("tema") === "acik" ? "acik" : "koyu";
}

function boya(g, urun, renk)
{
    g.removeAll();
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, renk.ust, renk.alt);
    g.text(urun.ad, 7, 7, renk.yazi);
    g.text(urun.fiyat + " altın", 7, 38, renk.fiyat);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();
}

function kart(ui, x, y, urun, renk)
{
    var g = ui.graphics().id("kart_" + urun.id).xy(x, y).wh(72, 52);

    boya(g, urun, renk);

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 136).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i], TEMA[temasi(p)]);
    }

    vitrin.button("Tema").id("tema").xy(80, 118).wh(72, 18);
    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() !== "tema")
    {
        return;
    }

    var yeni = temasi(p) === "koyu" ? "acik" : "koyu";

    p.getStates().setString("tema", yeni);

    for (var i = 0; i < URUNLER.length; i++)
    {
        boya(ctx.get("kart_" + URUNLER[i].id), URUNLER[i], TEMA[yeni]);
    }
}
```

```yanlis
var TEMA = {
    koyu: { ust: 0xff3a3b34, alt: 0xff20211d, yazi: 0xffffffff, fiyat: 0xffffcc33 },
    acik: { ust: 0xfffff6e0, alt: 0xffe2cfa6, yazi: 0xff6b4a22, fiyat: 0xffb05a00 }
};

var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function temasi(p)
{
    return p.getStates().getString("tema") === "acik" ? "acik" : "koyu";
}

function boya(g, urun, renk)
{
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, renk.ust, renk.alt);
    g.text(urun.ad, 7, 7, renk.yazi);
    g.text(urun.fiyat + " altın", 7, 38, renk.fiyat);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();
}

function kart(ui, x, y, urun, renk)
{
    var g = ui.graphics().id("kart_" + urun.id).xy(x, y).wh(72, 52);

    boya(g, urun, renk);

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 136).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i], TEMA[temasi(p)]);
    }

    vitrin.button("Tema").id("tema").xy(80, 118).wh(72, 18);
    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() !== "tema")
    {
        return;
    }

    p.getStates().setString("tema", temasi(p) === "koyu" ? "acik" : "koyu");

    URUNLER.forEach(function (u)
    {
        boya(ctx.get("kart_" + u.id), u, TEMA[temasi(p)]);
    });
}
```

```yanlis
var TEMA = {
    koyu: { ust: 0xff3a3b34, alt: 0xff20211d, yazi: 0xffffffff, fiyat: 0xffffcc33 },
    acik: { ust: 0xfffff6e0, alt: 0xffe2cfa6, yazi: 0xff6b4a22, fiyat: 0xffb05a00 }
};

var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

function temasi(p)
{
    return p.getStates().getString("tema") === "acik" ? "acik" : "koyu";
}

function boya(g, urun, renk)
{
    g.removeAll();
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, renk.ust, renk.alt);
    g.text(urun.ad, 7, 7, renk.yazi);
    g.text(urun.fiyat + " altın", 7, 38, renk.fiyat);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();
}

function kart(ui, x, y, urun, renk)
{
    var g = ui.graphics().xy(x, y).wh(72, 52);

    boya(g, urun, renk);

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 136).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i], TEMA[temasi(p)]);
    }

    vitrin.button("Tema").id("tema").xy(80, 118).wh(72, 18);
    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() !== "tema")
    {
        return;
    }

    p.getStates().setString("tema", temasi(p) === "koyu" ? "acik" : "koyu");

    URUNLER.forEach(function (u)
    {
        boya(ctx.get("kart_" + u.id), u, TEMA[temasi(p)]);
    });
}
```

```yanlis
var TEMA = {
    koyu: { ust: 0xff3a3b34, alt: 0xff20211d, yazi: 0xffffffff, fiyat: 0xffffcc33 },
    acik: { ust: 0xfffff6e0, alt: 0xffe2cfa6, yazi: 0xff6b4a22, fiyat: 0xffb05a00 }
};

var URUNLER = [
    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },
    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },
    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },
    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },
    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }
];

var secili = "koyu";

function temasi(p)
{
    return secili;
}

function boya(g, urun, renk)
{
    g.removeAll();
    g.image(mappet.texture("ahsap"), 0, 0, 72, 52, 16, 16);
    g.gradient(3, 3, 66, 46, renk.ust, renk.alt);
    g.text(urun.ad, 7, 7, renk.yazi);
    g.text(urun.fiyat + " altın", 7, 38, renk.fiyat);
    g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();
}

function kart(ui, x, y, urun, renk)
{
    var g = ui.graphics().id("kart_" + urun.id).xy(x, y).wh(72, 52);

    boya(g, urun, renk);

    ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);
    ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);
}

function main(c)
{
    var p = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var vitrin = ui.layout();

    vitrin.getCurrent().rxy(0.5, 0.5).wh(232, 136).anchor(0.5);

    for (var i = 0; i < URUNLER.length; i++)
    {
        kart(vitrin, (i % 3) * 80, Math.floor(i / 3) * 60, URUNLER[i], TEMA[temasi(p)]);
    }

    vitrin.button("Tema").id("tema").xy(80, 118).wh(72, 18);
    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.getLast() !== "tema")
    {
        return;
    }

    secili = secili === "koyu" ? "acik" : "koyu";

    URUNLER.forEach(function (u)
    {
        boya(ctx.get("kart_" + u.id), u, TEMA[temasi(p)]);
    });
}
```

```ipucu
Üç değişiklik var: `boya`nın ilk satırı `g.removeAll();`, kâğıda `.id("kart_" + urun.id)`, handler'da defteri çevirip altı ürünü `boya(ctx.get("kart_" + u.id), u, TEMA[temasi(p)])` ile gezmek.
```

```denetim
function renk(d, kim) { var u = d.pencere(kim), l = u.turden("graphics").map(function (k) { var s = u.sekilde(k.x + 30, k.y + 30); d.olsun(s, "Kartların üstünde hiçbir şekil kalmamış. g.removeAll() boya fonksiyonunun ilk satırı olmalı; sona yazılırsa yeni çizdiklerini de siler."); return s.renk >>> 0; }); return l.every(function (r) { return r === 0xff3a3b34; }) ? "koyu" : l.every(function (r) { return r === 0xfffff6e0; }) ? "acik" : "karışık"; }
dene("Düğme altı kartı da boyuyor", function (d) { d.calistir(); d.olsun(renk(d) === "koyu", "Pencere ilk açılışta koyu temayla gelmeliydi."); d.tikla("tema"); d.olsun(renk(d) === "acik", "Tema düğmesine basıldı ama altı kartın altısı da açık renge dönmedi."); d.tikla("tema"); d.olsun(renk(d) === "koyu", "İkinci basışta kartlar koyuya dönmedi."); });
dene("Kâğıt her basışta temizleniyor", function (d) { d.calistir(); var a = d.pencere().cizim.length; d.tikla("tema"); d.tikla("tema"); d.tikla("tema"); d.olsun(renk(d) === "acik", "Üç basıştan sonra kartlar açık temada olmalıydı."); var b = d.pencere().cizim.length; d.olsun(a === b, "Açılışta " + a + " şekil vardı, üç basıştan sonra " + b + " oldu. Yeniden çizmeden önce g.removeAll() de."); });
dene("Tema oyuncuya özel ve kalıcı", function (d) { d.calistir(); var e = d.ortam.sunucu.getPlayer("Ece"); d._bak(d.ortam.tetikle("main", e)); d.tikla("tema", e); d.kapat(); d.calistir(); d.olsun(renk(d) === "koyu", "Ece temasını değiştirdi, senin pencerenin de rengi değişti. Temayı oyuncunun defterine yaz."); d.kapat(e); d._bak(d.ortam.tetikle("main", e)); d.olsun(renk(d, e) === "acik", "Ece pencereyi kapatıp açtı, seçtiği açık tema gelmedi."); });
dene("Kartlar yerinde boyanıyor, adları karışmıyor", function (d) { function adlar(ne) { var u = d.pencere(); ["Ekmek", "Elma", "Biftek", "Ok", "Kılıç", "İnci"].forEach(function (a) { d.olsun(u.yazilar.indexOf(a) >= 0, ne + " \"" + a + "\" yazan kart yok. boya her karta kendi ürününü çizmeli."); }); } d.calistir(); adlar("Pencere açılınca"); var no = d.oyuncu.getUIContext()._.ekran.no; d.tikla("tema"); adlar("Tema değişince"); d.olsun(d.oyuncu.getUIContext()._.ekran.no === no, "Tema düğmesi pencereyi baştan açtı. Oyuncunun kaydırdığı, yazdığı her şey silinirdi; kâğıtları ctx.get ile bulup yerinde boya."); });
```

## Kendi oyununda yap

Kendi tahtan, kendi kartın. Bir resim çizmen ya da bulman gerekir: 16 x 16 küçük bir PNG yeter.

```liste
- Resmi **Dokular** bölümüne yükle, kimliğini `ahsap` yap. :: Mappet panelini `=` ile aç, soldan Dokular'ı seç, **Dosya seç...** düğmesiyle yükle.
- Altı kartlık scripti kopyala, çalıştır. :: Kartların kenarı mor siyah kareliyse kimlik farklıdır: `mappet.texture("...")` içindeki adı düzelt.
- Resmin 32 x 32 ise son iki sayıyı da `32, 32` yap. :: Sayılar resmin kendi ölçüsü değilse desen büyür ya da küçülür.
- `kart` fonksiyonunu ayrı bir `arayuz_kit` scriptine taşı. :: Sonuna `module.exports = { kart: kart };` yaz. Kullanan script `var kit = require("arayuz_kit");` deyip `kit.kart(...)` çağırır.
- Fareyi kartların üstünde gezdir. :: Yalnız altındaki kart parlamalı. Hepsi birden parlıyorsa `hoverOnly` eksiktir.
```

## Son

- Renk `0x` + saydamlık + kırmızı, yeşil, mavi. Baştaki `ff` unutulursa kutu görünmez.
- Sonra çizilen üstte durur: gölge, zemin, resim, yazı, parlama.
- Çizim tıklanmaz. Üstüne `ui.click()` serersin.
- Bir kere çiz, fonksiyona al, döngüyle diz. Yerinde yenilerken önce `removeAll()`.

Panel güzel ama bir kusuru var: açıkken oyuncu **yürüyemez**. Can, mermi, enerji gibi şeyler oynarken görünmeli. Sıradaki derste oyuncunun ekranına, koşarken de duran bir gösterge koyacaksın.
