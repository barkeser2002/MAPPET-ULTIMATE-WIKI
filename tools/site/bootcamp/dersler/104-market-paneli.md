# Konu projesi: market
slug: market-paneli
seviye: zor
bolum: Arayüz
sure: 15
simge: gold_ingot
ozet: Ürün tablosundan kurulan, bakiyesi canlı, hileye dayanan bir market penceresi.
hedef: Tabloyu, çizimi, form denetimini ve satın almayı tek markette birleştirecek, sonra ona hile yapmayı deneyeceksin.

Bu konuda parçaları tek tek yaptın. Şimdi hepsi aynı pencerede çalışacak.

Marketi bir **dükkân** gibi düşün. Vitrin müşteriye bakar, güzel olsun yeter. Kasa ise tezgâhın arkasındadır: fiyatı etiketten değil **kendi defterinden** okur, parayı saymadan malı vermez. Vitrini tarayıcıya, kasayı sunucuya koyacağız.

## Vitrini tablo kursun
bravo: Panelde tek ürün adı yazmıyor. Tabloya eklediğin her satır kendiliğinden rafa çıkar.

Bütün ürünler `URUNLER` tablosunda. Anahtar ürünün kimliği, `tur` ise hangi rafa gireceği.

`ac(c, p, tur)` o türün penceresini açar. Kart çizimi hazır: `kart(ui, id)`. Senin işin rafı doldurmak ve sekmeleri çalıştırmak.

Sekme değişince bambaşka bir sayfa gelir, burada pencereyi yeniden açmak doğrudur. Oyuncunun yarım bıraktığı bir yazı yok.

```gorev
1. `ac` içinde tabloyu gez: `tur`u uyan her ürün için ızgaraya 52 piksel yüksek bir hücre ekle (`izgara.layout()`) ve `kart(hucre, id)` ile doldur.
2. `handler`da `tur_yemek` ve `tur_silah` düğmeleri o rafı açsın.
```

```baslangic
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    // Rafı tablodan doldur

    p.openUI(ui, true);
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    // Sekme düğmeleri
}
```

```cozum
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    p.openUI(ui, true);
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
    }
}
```

```baska
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    for (var id in URUNLER)
    {
        if (URUNLER[id].tur !== tur)
        {
            continue;
        }

        var hucre = izgara.layout();

        hucre.getCurrent().h(52);
        kart(hucre, id);
    }

    p.openUI(ui, true);
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "tur_yemek")
    {
        ac(c, p, "yemek");
    }
    else if (son === "tur_silah")
    {
        ac(c, p, "silah");
    }
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    var idler = tur === "yemek" ? ["ekmek", "elma", "et"] : ["kilic", "ok", "kalkan"];

    idler.forEach(function (id)
    {
        var hucre = izgara.layout();

        hucre.getCurrent().h(52);
        kart(hucre, id);
    });

    p.openUI(ui, true);
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
    }
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        var hucre = izgara.layout();

        hucre.getCurrent().h(52);
        kart(hucre, id);
    });

    p.openUI(ui, true);
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
    }
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    p.openUI(ui, true);
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son);
    }
}
```

```ipucu
Döngü: `Object.keys(URUNLER).forEach(function (id) { ... });` İçinde `if (URUNLER[id].tur === tur)`. Sekmede türü kimlikten kes: `"tur_silah".slice(4)` sana `silah` verir.
```

```denetim
function kartlar(d) { return d.pencere().turden("click").map(function (k) { return k.n.id.replace("kart_", ""); }).sort().join(", "); }
dene("Yemek rafı açılıyor", function (d) { d.calistir(); d.olsun(kartlar(d) === "ekmek, elma, et", "Yemek rafında ekmek, elma, et olmalıydı, \"" + (kartlar(d) || "hiç kart yok") + "\" var."); });
dene("Sekmeler çalışıyor", function (d) { d.calistir(); d.tikla("tur_silah"); d.olsun(kartlar(d) === "kalkan, kilic, ok", "Silah sekmesinde kalkan, kilic, ok olmalıydı, \"" + (kartlar(d) || "hiç kart yok") + "\" var."); d.tikla("tur_yemek"); d.olsun(kartlar(d) === "ekmek, elma, et", "Yemek sekmesine dönünce raf \"" + (kartlar(d) || "boş") + "\" oldu."); });
dene("Tabloya eklenen ürün rafa çıkıyor", function (d) { d.al("URUNLER").kurabiye = { ad: "Kurabiye", tur: "yemek", fiyat: 1, esya: "minecraft:cookie" }; d.calistir(); d.olsun(/kurabiye/.test(kartlar(d)), "Tabloya kurabiye ekledik, rafta yok: " + kartlar(d) + ". Ürün adlarını elle yazma, tabloyu gez."); d.olsun(d.pencere().gorulur("kart_kurabiye"), "Kurabiye rafta ama görünen yere gelmiyor."); });
dene("Her kart kendi hücresinde", function (d) { d.calistir(); var u = d.pencere(), g = u.turden("graphics"); u.turden("click").forEach(function (k) { d.olsun(g.some(function (x) { return x.x === k.x && x.y === k.y && x.w === k.w && x.h === k.h; }), "\"" + k.n.id + "\" kartının kâğıdı, eşyası ve tıklama alanı ayrı gözlere dağıldı. Her ürün için izgara.layout() ile bir hücre aç, kartı onun içine çiz."); }); });
```

## Seç, adet yaz, tutarı gör
bravo: Seçim defterde, ekran defterden çiziliyor. Hangi düğmeye basılırsa basılsın tek yer yeniliyor.
ortam: {"defter": {"altin": 50}}

Pencere büyüdükçe "şu düğmede şu yazıyı değiştir" satırları birbirine girer. Daha temiz bir yol var:

1. Düğme yalnız **durumu** değiştirir: hangi ürün seçili?
2. Tek bir `ciz(p)` fonksiyonu bütün ekranı o duruma göre yeniler.

Seçili ürün oyuncunun defterinde `market_urun` olarak duruyor. Adet ise kutuda: `ctx.getData().getInt("adet")`.

Seçili kartın üstünde yeşil bir çizgi olacak. Çizgiler hazır ve gizli: kimlikleri `sec_ekmek`, `sec_elma` gibi. `visible(true)` görünür yapar.

```gorev
1. `handler`: karta basılınca ürünün kimliğini `market_urun`a yaz.
2. `ciz`: seçili ürünün çizgisini göster, ötekileri gizle. `secim` yazısı `Ekmek x3 = 12 altın` gibi olsun; seçim yoksa `Bir ürün seç`.
```

```baslangic
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p);
}

function ciz(p)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    ctx.get("secim").label("Bir ürün seç");
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    ciz(p);
}
```

```cozum
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p);
}

function ciz(p)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        p.getStates().setString("market_urun", son.slice(5));
    }

    ciz(p);
}
```

```baska
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p);
}

function ciz(p)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    var metin = "§7Bir ürün seç";

    if (u)
    {
        metin = "§f" + u.ad + " x" + adet + " = §6" + u.fiyat * adet + " altın";
    }

    ctx.get("secim").label(metin);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        p.getStates().setString("market_urun", son.slice(5));
    }

    ciz(p);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p);
}

function ciz(p)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi && id === secili)
        {
            cizgi.visible(true);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        p.getStates().setString("market_urun", son.slice(5));
    }

    ciz(p);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p);
}

function ciz(p)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        ctx.get("sec_" + id).visible(id === secili);
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        p.getStates().setString("market_urun", son.slice(5));
    }

    ciz(p);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p);
}

function ciz(p)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        p.getStates().setString("market_urun", son.slice(5));
        ciz(p);
    }
}
```

```ipucu
Rafta yalnız bir türün kartları var, `ctx.get("sec_kilic")` yemek rafında null döner. Önce var mı diye bak, sonra `visible(id === secili)` de.
```

```denetim
function secim(d) { return d.pencere().bul("secim").goz.replace(/§./g, ""); }
function cizgiler(d) { var u = d.pencere(); return Object.keys(d.al("URUNLER")).filter(function (id) { var n = u.bul("sec_" + id); return n && n.gorunur; }).join(", "); }
dene("Kart seçiliyor, çizgisi yanıyor", function (d) { d.calistir(); d.olsun(secim(d) === "Bir ürün seç", "Açılışta \"Bir ürün seç\" yazmalıydı, \"" + secim(d) + "\" var."); d.tikla("kart_ekmek"); d.olsun(cizgiler(d) === "ekmek", "Ekmek seçildi, çizgisi yanan kart: " + (cizgiler(d) || "hiçbiri") + "."); d.tikla("kart_et"); d.olsun(cizgiler(d) === "et", "Sonra Biftek seçildi, çizgisi yanan kart: " + (cizgiler(d) || "hiçbiri") + ". Yalnız et yanmalıydı."); });
dene("Tutar adetle değişiyor", function (d) { d.calistir(); d.tikla("kart_ekmek"); d.olsun(secim(d) === "Ekmek x1 = 4 altın", "Ekmek seçilince \"Ekmek x1 = 4 altın\" yazmalıydı, \"" + secim(d) + "\" var."); d.doldur("adet", 3); d.olsun(secim(d) === "Ekmek x3 = 12 altın", "Adet 3 yapıldı, \"Ekmek x3 = 12 altın\" yazmalıydı, \"" + secim(d) + "\" var. Adet değişince de ciz çağrılmalı."); });
dene("Sekme değişince seçim sıfırlanıyor", function (d) { d.calistir(); d.tikla("kart_ekmek"); d.tikla("tur_silah"); d.olsun(secim(d) === "Bir ürün seç", "Silah rafına geçildi, hâlâ \"" + secim(d) + "\" yazıyor."); d.tikla("kart_kilic"); d.olsun(secim(d) === "Kılıç x1 = 40 altın", "Kılıç seçildi, \"" + secim(d) + "\" yazıyor."); });
```

## Çok hızlı iki tık
bravo: Kasa her müşteriye sıfırdan bakar.

Kesende 50 altın var, kılıç 40. Oyuncu **Al** düğmesine bir saniyede iki kez bastı. İkisi de sunucuya ulaştı.

```secenek
- [ ] İki kılıç alır, altını eksi 30 olur. :: Bu ancak kasa parayı saymadan mal verirse olur. Denetim her istekte baştan yapılır.
- [x] Birincisi olur, ikincisi "Altının yetmiyor" der. :: Sunucu istekleri sırayla işler. İkinci istek geldiğinde defterde 10 altın vardır.
- [ ] İkisi de iptal olur. :: İlk istek ikinciyi bilmez. Kendi sırası gelince parası yeter ve olur.
- [ ] Düğmeyi basınca kapatmazsan önleyemezsin. :: Düğmeyi kapatmak yalnız görünüştür. Koruyan şey, her isteği sunucuda ayrı denetlemektir.
```

## Kasa: denetle, öde, ver, güncelle
bravo: Dört iş, doğru sırada. Yetmeyince hiçbiri olmuyor.
ortam: {"defter": {"altin": 50}}

**Al ve ver** dersindeki sıra burada da geçerli, sonuna bir iş eklenir:

1. **Denetle**: böyle bir ürün var mı, altın yetiyor mu?
2. **Öde**: altını düş.
3. **Ver**: eşyayı çantaya koy, ses çal.
4. **Güncelle**: bakiyeyi ve uyarıyı ekrana yaz.

`satinAl` form denetimindeki gibi konuşur: sorun varsa nedenini yazı olarak döner, yoksa `null`.

```gorev
1. `satinAl(p, id, adet)`: ürün yoksa `Önce bir ürün seç`, altın yetmiyorsa `Altının yetmiyor` dönsün. Yoksa altını düşsün, eşyayı versin, `minecraft:entity.experience_orb.pickup` sesini çalsın.
2. `ciz`: `bakiye` yazısı oyuncunun altınını göstersin.

Fiyatı `URUNLER` tablosundan al, ekrandaki yazıdan değil.
```

```baslangic
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    return "Kasa henüz kapalı";
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```cozum
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!u) return "Önce bir ürün seç";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```baska
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!u)
    {
        return "Önce bir ürün seç";
    }

    var tutar = u.fiyat * adet;
    var kalan = d.getNumber("altin") - tutar;

    if (kalan < 0)
    {
        return "Altının yetmiyor";
    }

    d.setNumber("altin", kalan);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!u) return "Önce bir ürün seç";

    p.giveItem(mappet.createItem(u.esya, adet));

    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!u) return "Önce bir ürün seç";
    if (d.getNumber("altin") < u.fiyat) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!u) return "Önce bir ürün seç";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```ipucu
Sıralama: iki `return`lü denetim, sonra `d.add("altin", -u.fiyat * adet)`, sonra `p.giveItem(mappet.createItem(u.esya, adet))`, en sonda `return null;`.
```

```denetim
function yazi(d, id) { return d.pencere().bul(id).goz.replace(/§./g, ""); }
function altin(d) { return d.oyuncu.getStates().getNumber("altin"); }
dene("Al deyince altın iniyor, eşya geliyor", function (d) { d.calistir(); d.tikla("kart_ekmek"); d.doldur("adet", 3); d.tikla("al"); d.olsun(d.oyuncudaki("bread") === 3, "3 ekmek alındı, çantada " + d.oyuncudaki("bread") + " ekmek var."); d.olsun(altin(d) === 38, "50 altınla 3 ekmek (12 altın) alındı, defterde 38 kalmalıydı, " + altin(d) + " var."); d.olsun(d.ses().length > 0, "Satın alınca ses çalmadı."); }, { defter: { altin: 50 } });
dene("Bakiye ekranda canlı", function (d) { d.calistir(); d.olsun(yazi(d, "bakiye") === "50 altın", "Açılışta sağ üstte \"50 altın\" yazmalıydı, \"" + yazi(d, "bakiye") + "\" var."); d.tikla("kart_et"); d.tikla("al"); d.olsun(yazi(d, "bakiye") === "42 altın", "Biftek alındı, sağ üstte \"42 altın\" yazmalıydı, \"" + yazi(d, "bakiye") + "\" var."); }, { defter: { altin: 50 } });
dene("Yetmeyince hiçbir şey olmuyor", function (d) { d.calistir(); d.tikla("tur_silah"); d.tikla("kart_kilic"); d.doldur("adet", 2); d.tikla("al"); d.olsun(d.oyuncudaki("iron_sword") === 0, "50 altınla 80 altınlık iki kılıç istendi, para yetmediği halde " + d.oyuncudaki("iron_sword") + " kılıç verildi. Denetim, vermekten önce gelir."); d.olsun(altin(d) === 50, "Alışveriş olmadı ama altın " + altin(d) + " oldu."); d.olsun(/yetmiyor/.test(yazi(d, "uyari")), "Pencerede \"Altının yetmiyor\" yazmalıydı, \"" + yazi(d, "uyari") + "\" var."); }, { defter: { altin: 50 } });
dene("Hızlı iki tıkta ikincisi reddediliyor", function (d) { d.calistir(); d.tikla("tur_silah"); d.tikla("kart_kilic"); d.tikla("al"); d.tikla("al"); d.olsun(d.oyuncudaki("iron_sword") === 1 && altin(d) === 10, "50 altınla iki kez 40'lık kılıca basıldı: " + d.oyuncudaki("iron_sword") + " kılıç, " + altin(d) + " altın. 1 kılıç ve 10 altın olmalıydı."); }, { defter: { altin: 50 } });
dene("Tam yetecek kadar altın", function (d) { d.calistir(); d.tikla("kart_ekmek"); d.doldur("adet", 3); d.tikla("al"); d.olsun(d.oyuncudaki("bread") === 3 && altin(d) === 0, "12 altınla 12 altınlık 3 ekmek alınabilmeliydi: " + d.oyuncudaki("bread") + " ekmek geldi, " + altin(d) + " altın kaldı."); }, { defter: { altin: 12 } });
dene("Ürün seçmeden Al", function (d) { d.calistir(); d.tikla("al"); d.olsun(/ürün seç/.test(yazi(d, "uyari")) && altin(d) === 50, "Hiç ürün seçmeden Al'a basıldı. Pencerede \"Önce bir ürün seç\" yazmalıydı, \"" + yazi(d, "uyari") + "\" var."); }, { defter: { altin: 50 } });
```

## Hileye dayanıyor mu?
bravo: Üç hile de tezgâhtan döndü. Fiyat, adet ve ürün: üçünü de kasa kendi denetliyor.
ortam: {"defter": {"altin": 50}, "kontrol": ["paket"], "paketler": [["Hileli: kılıç 1 altına", {}, "kart_kilic_1"], ["Hileli: adet -10", {"adet": -10}, "adet"], ["Hileli: \"toString\" ürünü", {}, "kart_toString"], ["Al", {"al": 2}, "al"]]}

Bir arkadaşın fiyatı kolay bulmak için **kartın kimliğine** koymuş: `kart_kilic_40`. Dürüst oyuncuda çalışıyor. Ama kimliği yollayan, oyuncunun bilgisayarıdır.

Aşağıda üç hileli mektup var. Birine bas, sonra **Al** de ve altınına bak:

- `kart_kilic_1`: "kılıcın fiyatı 1".
- Adet **eksi 10**: eksi tutar düşmek, altın **eklemek** demektir. Kutudaki `limit` yalnız dürüst oyuncuyu durdurur.
- `toString`: tabloda böyle bir ürün yok, ama JavaScript'te **her nesnenin** gizli bir `toString`i vardır. `URUNLER["toString"]` boş dönmez.

Sonuncusu için sor: `URUNLER.hasOwnProperty(id)`, "bunu tabloya **ben mi** yazdım?"

```gorev
1. Fiyatı kimlikten çıkar: kart kimliği yine `kart_kilic` olsun, fiyat tablodan okunsun.
2. `satinAl`: tabloda olmayan ürün ve 1 ile 64 arasında olmayan adet için `Geçersiz istek` dönsün.
3. `ciz` de tabloda olmayan ürünü seçim saymasın.
```

```baslangic
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id + "_" + u.fiyat).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    var fiyat = d.getNumber("market_fiyat");

    if (!u) return "Önce bir ürün seç";
    if (d.getNumber("altin") < fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        var parca = son.split("_");

        d.setString("market_urun", parca[1]);
        d.setNumber("market_fiyat", Number(parca[2] || 0));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```cozum
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```baska
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (Object.keys(URUNLER).indexOf(id) < 0) return "Geçersiz istek";
    if (adet < 1 || adet > 64) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        var istenen = son.slice(5);

        d.setString("market_urun", URUNLER.hasOwnProperty(istenen) ? istenen : "");
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!u || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER[secili];

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id + "_" + u.fiyat).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    var fiyat = d.getNumber("market_fiyat");

    if (d.getNumber("altin") < fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        var parca = son.split("_");

        d.setString("market_urun", parca[1]);
        d.setNumber("market_fiyat", Number(parca[2] || 0));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    ciz(p, uyari);
}
```

```ipucu
Kasanın ilk iki satırı: `if (!id) return "Önce bir ürün seç";` ve `if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";`
```

```denetim
function altin(d) { return d.oyuncu.getStates().getNumber("altin"); }
function kart(d, id) { var k = d.pencere().turden("click").filter(function (x) { return x.n.id.indexOf("kart_" + id) === 0; })[0]; d.olsun(k, "Rafta " + id + " kartı yok."); return k.n.id; }
dene("Fiyatı oyuncu belirleyemiyor", function (d) { d.calistir(); d.tikla("tur_silah"); d.tikla(kart(d, "kilic")); d.paket({}, "kart_kilic_1"); d.paket({ al: 2 }, "al"); d.olsun(d.oyuncudaki("iron_sword") === 0 || altin(d) <= 10, "Hileli istemci \"kart_kilic_1\" yolladı ve 40 altınlık kılıcı " + (50 - altin(d)) + " altına aldı. Fiyat her zaman tablodan okunur."); }, { defter: { altin: 50 } });
dene("Eksi ve kocaman adet geri dönüyor", function (d) { [-10, 0, 65, 100000].forEach(function (n) { d.calistir(); d.tikla(kart(d, "ekmek")); d.paket({ adet: n, al: 2 }, "al"); d.olsun(altin(d) === 5000, "Adet " + n + " yollandı, altın 5000 iken " + altin(d) + " oldu."); d.olsun(d.oyuncudaki("bread") === 0, "Adet " + n + " yollandı ve " + d.oyuncudaki("bread") + " ekmek verildi."); }); }, { defter: { altin: 5000 } });
dene("Tabloda olmayan ürün satılmıyor", function (d) { d.calistir(); ["kart_toString", "kart_ejderha"].forEach(function (x) { d.paket({}, x); d.paket({ al: 2 }, "al"); d.olsun(altin(d) === 50, "\"" + x + "\" istendi, altın 50 iken " + altin(d) + " oldu."); var y = d.pencere().bul("secim").goz; d.olsun(!/undefined|NaN/.test(y), "\"" + x + "\" istenince pencerede \"" + y.replace(/§./g, "") + "\" yazıyor. ciz de tabloya baksın."); }); }, { defter: { altin: 50 } });
dene("Dürüst alışveriş sürüyor", function (d) { d.calistir(); d.tikla(kart(d, "ekmek")); d.doldur("adet", 3); d.tikla("al"); d.olsun(d.oyuncudaki("bread") === 3 && altin(d) === 38, "Dürüst oyuncu 3 ekmek istedi: " + d.oyuncudaki("bread") + " ekmek, " + altin(d) + " altın. 3 ve 38 olmalıydı."); }, { defter: { altin: 50 } });
dene("Kapıdan dönenlere sebebi yazılıyor", function (d) {
  function uyari() { return d.pencere().bul("uyari").goz.replace(/§./g, ""); }
  d.calistir(); d.paket({ al: 2 }, "al"); d.olsun(/ürün seç/.test(uyari()), "Ürün seçmeden Al'a basınca \"Önce bir ürün seç\" yazmalıydı, \"" + uyari() + "\" var.");
  d.paket({}, "kart_ejderha"); d.paket({ al: 2 }, "al"); d.olsun(/Geçersiz istek|ürün seç/.test(uyari()), "Tabloda olmayan ürün istendi, \"Geçersiz istek\" yazmalıydı, \"" + uyari() + "\" var.");
  d.tikla(kart(d, "ekmek")); d.paket({ adet: 13, al: 2 }, "al"); d.olsun(/yetmiyor/.test(uyari()) && altin(d) === 50 && !d.oyuncudaki("bread"), "50 altınla 52 altınlık 13 ekmek istendi. Alışveriş olmamalı ve \"Altının yetmiyor\" yazmalıydı, \"" + uyari() + "\" var, altın " + altin(d) + ".");
}, { defter: { altin: 50 } });
dene("Tam 64 tane, tam yetecek altınla", function (d) { d.calistir(); d.tikla(kart(d, "ekmek")); d.paket({ adet: 64, al: 2 }, "al"); d.olsun(d.oyuncudaki("bread") === 64 && altin(d) === 0, "256 altınla 64 ekmek istendi: " + d.oyuncudaki("bread") + " ekmek, " + altin(d) + " altın. 64 geçerli bir adettir ve para tam yetiyor."); }, { defter: { altin: 256 } });
dene("1 tane de olur", function (d) { d.calistir(); d.tikla(kart(d, "ekmek")); d.paket({ adet: 1, al: 2 }, "al"); d.olsun(d.oyuncudaki("bread") === 1 && altin(d) === 0, "4 altınla 1 ekmek istendi: " + d.oyuncudaki("bread") + " ekmek, " + altin(d) + " altın. 1 geçerli bir adettir."); }, { defter: { altin: 4 } });
dene("Sıfır adet de geçersiz", function (d) { [0, -10, 65].forEach(function (n) { d.calistir(); d.tikla(kart(d, "ekmek")); d.paket({ adet: n, al: 2 }, "al"); var y = d.pencere().bul("uyari").goz.replace(/§./g, ""); d.olsun(/Geçersiz istek/.test(y), "Adet " + n + " yollandı, \"Geçersiz istek\" yazmalıydı, \"" + y + "\" var. Geçerli adet 1 ile 64 arasıdır."); }); }, { defter: { altin: 5000 } });
```

## Yönetici ürün eklesin
bravo: Yeni ürün koda dokunmadan rafa çıktı. Sunucu kapansa da yerinde.
ortam: {"ad": "Oyuncu", "defter": {"altin": 50}, "esyalar": [["cookie", 5]], "oyuncular": ["Ece"], "kontrol": ["paket"], "paketler": [["Ece, yetkisiz, ürün eklemeyi denesin", {"yeni_fiyat": 1, "ekle": 2}, "ekle", "Ece"]]}

Her yeni ürün için scripti açmak yorar. Yönetici eşyayı **eline alsın**, fiyatı yazsın, **Elindekini ekle**ye bassın.

İki tuzak var:

- Düğmeyi yalnız yöneticiye göstermek yetmez. Yetkisiz oyuncu düğmeyi görmese de o paketi yollayabilir. Yetkiyi `ekle` **içinde** sor.
- `URUNLER` bir değişkendir, sunucu kapanınca ilk haline döner. Eklenenleri sunucu defterine yaz. Defter yazı tutar, tabloyu `JSON.stringify` ile yazıya çevirirsin.

`yukle(c)` hazır: defterdeki ekleri açılışta tabloya katar.

```gorev
`ekle(c, p, fiyat)` fonksiyonunu tamamla:

1. Yetkisi yoksa `Yetkin yok`, eli boşsa `Eline bir eşya al`, fiyat 1 ile 9999 arasında değilse `Geçersiz fiyat` dönsün.
2. Ürünü `market_ek` kaydına ekleyip deftere yazsın, sonra `yukle(c)` desin ve `null` dönsün.
```

```baslangic
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

var YETKILILER = ["oyuncu"];

function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function ekler(c)
{
    return JSON.parse(c.getServer().getStates().getString("market_ek") || "{}");
}

function yukle(c)
{
    var ek = ekler(c);

    Object.keys(ek).forEach(function (id) { URUNLER[id] = ek[id]; });
}

function ekle(c, p, fiyat)
{
    var elde = p.getMainItem();
    var esya = String(elde.getItem().getId());
    var id = esya.split(":").pop();
    var urun = {
        ad: String(elde.getDisplayName()),
        tur: p.getStates().getString("market_tur"),
        fiyat: fiyat,
        esya: esya
    };

    return "Ekleme henüz yazılmadı";
}

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 160).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    if (yetkiliMi(p))
    {
        kutu.trackpad(10).id("yeni_fiyat").limit(1, 9999, true).y(142).wh(70, 18);
        kutu.button("Elindekini ekle").id("ekle").xy(76, 142).wh(110, 18);
    }

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    yukle(c);
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    if (son === "ekle")
    {
        var sorun = ekle(c, p, ctx.getData().getInt("yeni_fiyat"));

        if (!sorun)
        {
            ac(c, p, d.getString("market_tur"));
            p.getUIContext().notify("Ürün rafa eklendi, aşağı kaydır");
            return;
        }

        uyari = "§c" + sorun;
    }

    ciz(p, uyari);
}
```

```cozum
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

var YETKILILER = ["oyuncu"];

function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function ekler(c)
{
    return JSON.parse(c.getServer().getStates().getString("market_ek") || "{}");
}

function yukle(c)
{
    var ek = ekler(c);

    Object.keys(ek).forEach(function (id) { URUNLER[id] = ek[id]; });
}

function ekle(c, p, fiyat)
{
    var elde = p.getMainItem();

    if (!yetkiliMi(p)) return "Yetkin yok";
    if (elde.isEmpty()) return "Eline bir eşya al";
    if (!(fiyat >= 1 && fiyat <= 9999)) return "Geçersiz fiyat";

    var esya = String(elde.getItem().getId());
    var ek = ekler(c);

    ek[esya.split(":").pop()] = {
        ad: String(elde.getDisplayName()),
        tur: p.getStates().getString("market_tur"),
        fiyat: fiyat,
        esya: esya
    };
    c.getServer().getStates().setString("market_ek", JSON.stringify(ek));
    yukle(c);

    return null;
}

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 160).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    if (yetkiliMi(p))
    {
        kutu.trackpad(10).id("yeni_fiyat").limit(1, 9999, true).y(142).wh(70, 18);
        kutu.button("Elindekini ekle").id("ekle").xy(76, 142).wh(110, 18);
    }

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    yukle(c);
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    if (son === "ekle")
    {
        var sorun = ekle(c, p, ctx.getData().getInt("yeni_fiyat"));

        if (!sorun)
        {
            ac(c, p, d.getString("market_tur"));
            p.getUIContext().notify("Ürün rafa eklendi, aşağı kaydır");
            return;
        }

        uyari = "§c" + sorun;
    }

    ciz(p, uyari);
}
```

```baska
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

var YETKILILER = ["oyuncu"];

function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function ekler(c)
{
    return JSON.parse(c.getServer().getStates().getString("market_ek") || "{}");
}

function yukle(c)
{
    var ek = ekler(c);

    Object.keys(ek).forEach(function (id) { URUNLER[id] = ek[id]; });
}

function ekle(c, p, fiyat)
{
    var elde = p.getMainItem();

    if (!yetkiliMi(p)) return "Yetkin yok";
    if (elde.isEmpty()) return "Eline bir eşya al";
    if (!(fiyat >= 1 && fiyat <= 9999)) return "Geçersiz fiyat";

    var esya = String(elde.getItem().getId());
    var id = esya.split(":").pop();
    var s = c.getServer().getStates();
    var ek = JSON.parse(s.getString("market_ek") || "{}");

    ek[id] = { ad: String(elde.getDisplayName()), tur: p.getStates().getString("market_tur"), fiyat: fiyat, esya: esya };
    s.setString("market_ek", JSON.stringify(ek));
    URUNLER[id] = ek[id];

    return null;
}

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 160).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    if (yetkiliMi(p))
    {
        kutu.trackpad(10).id("yeni_fiyat").limit(1, 9999, true).y(142).wh(70, 18);
        kutu.button("Elindekini ekle").id("ekle").xy(76, 142).wh(110, 18);
    }

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    yukle(c);
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    if (son === "ekle")
    {
        var sorun = ekle(c, p, ctx.getData().getInt("yeni_fiyat"));

        if (!sorun)
        {
            ac(c, p, d.getString("market_tur"));
            p.getUIContext().notify("Ürün rafa eklendi, aşağı kaydır");
            return;
        }

        uyari = "§c" + sorun;
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

var YETKILILER = ["oyuncu"];

function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function ekler(c)
{
    return JSON.parse(c.getServer().getStates().getString("market_ek") || "{}");
}

function yukle(c)
{
    var ek = ekler(c);

    Object.keys(ek).forEach(function (id) { URUNLER[id] = ek[id]; });
}

function ekle(c, p, fiyat)
{
    var elde = p.getMainItem();

    if (elde.isEmpty()) return "Eline bir eşya al";
    if (!(fiyat >= 1 && fiyat <= 9999)) return "Geçersiz fiyat";

    var esya = String(elde.getItem().getId());
    var ek = ekler(c);

    ek[esya.split(":").pop()] = {
        ad: String(elde.getDisplayName()),
        tur: p.getStates().getString("market_tur"),
        fiyat: fiyat,
        esya: esya
    };
    c.getServer().getStates().setString("market_ek", JSON.stringify(ek));
    yukle(c);

    return null;
}

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 160).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    if (yetkiliMi(p))
    {
        kutu.trackpad(10).id("yeni_fiyat").limit(1, 9999, true).y(142).wh(70, 18);
        kutu.button("Elindekini ekle").id("ekle").xy(76, 142).wh(110, 18);
    }

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    yukle(c);
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    if (son === "ekle")
    {
        var sorun = ekle(c, p, ctx.getData().getInt("yeni_fiyat"));

        if (!sorun)
        {
            ac(c, p, d.getString("market_tur"));
            p.getUIContext().notify("Ürün rafa eklendi, aşağı kaydır");
            return;
        }

        uyari = "§c" + sorun;
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

var YETKILILER = ["oyuncu"];

function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function ekler(c)
{
    return JSON.parse(c.getServer().getStates().getString("market_ek") || "{}");
}

function yukle(c)
{
    var ek = ekler(c);

    Object.keys(ek).forEach(function (id) { URUNLER[id] = ek[id]; });
}

function ekle(c, p, fiyat)
{
    var elde = p.getMainItem();

    if (!yetkiliMi(p)) return "Yetkin yok";
    if (elde.isEmpty()) return "Eline bir eşya al";
    if (!(fiyat >= 1 && fiyat <= 9999)) return "Geçersiz fiyat";

    var esya = String(elde.getItem().getId());

    URUNLER[esya.split(":").pop()] = {
        ad: String(elde.getDisplayName()),
        tur: p.getStates().getString("market_tur"),
        fiyat: fiyat,
        esya: esya
    };

    return null;
}

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 160).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    if (yetkiliMi(p))
    {
        kutu.trackpad(10).id("yeni_fiyat").limit(1, 9999, true).y(142).wh(70, 18);
        kutu.button("Elindekini ekle").id("ekle").xy(76, 142).wh(110, 18);
    }

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    yukle(c);
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    if (son === "ekle")
    {
        var sorun = ekle(c, p, ctx.getData().getInt("yeni_fiyat"));

        if (!sorun)
        {
            ac(c, p, d.getString("market_tur"));
            p.getUIContext().notify("Ürün rafa eklendi, aşağı kaydır");
            return;
        }

        uyari = "§c" + sorun;
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

var YETKILILER = ["oyuncu"];

function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function ekler(c)
{
    return JSON.parse(c.getServer().getStates().getString("market_ek") || "{}");
}

function yukle(c)
{
    var ek = ekler(c);

    Object.keys(ek).forEach(function (id) { URUNLER[id] = ek[id]; });
}

function ekle(c, p, fiyat)
{
    var elde = p.getMainItem();

    if (!yetkiliMi(p)) return "Yetkin yok";
    if (elde.isEmpty()) return "Eline bir eşya al";
    if (!(fiyat >= 1 && fiyat <= 9999)) return "Geçersiz fiyat";

    var esya = String(elde.getItem().getId());
    var ek = {};

    ek[esya.split(":").pop()] = {
        ad: String(elde.getDisplayName()),
        tur: p.getStates().getString("market_tur"),
        fiyat: fiyat,
        esya: esya
    };
    c.getServer().getStates().setString("market_ek", JSON.stringify(ek));
    yukle(c);

    return null;
}

function kart(ui, id)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(u.fiyat + " altın", 5, 38, 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 160).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button("Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    if (yetkiliMi(p))
    {
        kutu.trackpad(10).id("yeni_fiyat").limit(1, 9999, true).y(142).wh(70, 18);
        kutu.button("Elindekini ekle").id("ekle").xy(76, 142).wh(110, 18);
    }

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    yukle(c);
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aAfiyetle kullan";
    }

    if (son === "ekle")
    {
        var sorun = ekle(c, p, ctx.getData().getInt("yeni_fiyat"));

        if (!sorun)
        {
            ac(c, p, d.getString("market_tur"));
            p.getUIContext().notify("Ürün rafa eklendi, aşağı kaydır");
            return;
        }

        uyari = "§c" + sorun;
    }

    ciz(p, uyari);
}
```

```ipucu
Önce eskileri oku: `var ek = ekler(c);` Sonra `ek[id] = urun;`, ardından `c.getServer().getStates().setString("market_ek", JSON.stringify(ek));` ve `yukle(c);`
```

```denetim
function rafta(d, id, kim) { return !!d.pencere(kim).bul("kart_" + id); }
function kapali(d) { d.kapat(); var t = d.al("URUNLER"); ["cookie", "diamond"].forEach(function (k) { delete t[k]; }); d.calistir(); }
dene("Elindeki eşya rafa çıkıyor ve satılıyor", function (d) { d.calistir(); d.doldur("yeni_fiyat", 6); d.tikla("ekle"); d.olsun(rafta(d, "cookie"), "Eline kurabiye alıp 6 altına ekledin, rafta yeni kart yok. Uyarı: \"" + d.pencere().bul("uyari").goz.replace(/§./g, "") + "\"."); var n = d.oyuncudaki("cookie"); d.tikla("kart_cookie"); d.tikla("al"); d.olsun(d.oyuncudaki("cookie") === n + 1 && d.oyuncu.getStates().getNumber("altin") === 44, "Eklenen kurabiye alındı: " + (d.oyuncudaki("cookie") - n) + " tane geldi, altın 50 iken " + d.oyuncu.getStates().getNumber("altin") + " oldu. 1 tane ve 44 olmalıydı."); }, { defter: { altin: 50 }, esyalar: [["cookie", 5]] });
dene("Yetkisiz oyuncu ekleyemiyor", function (d) { var e = d.ortam.sunucu.getPlayer("Ece"); e.giveItem(d.ortam.mappet.createItem("minecraft:diamond", 1)); d._bak(d.ortam.tetikle("main", e)); d.olsun(!d.pencere(e).bul("ekle"), "Ece yönetici değil ama ekleme düğmesini görüyor."); d.paket({ yeni_fiyat: 1, ekle: 2 }, "ekle", e); d.olsun(!rafta(d, "diamond", e), "Ece düğmeyi görmeden \"ekle\" paketi yolladı ve elması 1 altına rafa koydu. Yetkiyi ekle fonksiyonunun içinde sor."); });
dene("Sunucu yeniden açılınca kalıyor", function (d) { d.calistir(); d.tikla("ekle"); d.bosalt(); d.ver("diamond", 1); d.doldur("yeni_fiyat", 90); d.tikla("ekle"); kapali(d); d.olsun(rafta(d, "diamond"), "Sunucu kapanıp açıldı, eklenen elmas raftan silindi. Tabloyu deftere de yaz."); d.olsun(rafta(d, "cookie"), "İki ürün eklendi, sunucu yeniden açılınca yalnız sonuncusu kaldı. Önce defterdeki ekleri oku, üstüne ekle."); }, { esyalar: [["cookie", 5]] });
dene("Kötü fiyat ve boş el geri dönüyor", function (d) {
  function uyari() { return d.pencere().bul("uyari").goz.replace(/§./g, ""); }
  d.calistir(); [0, -5, 10000].forEach(function (n) { d.paket({ yeni_fiyat: n, ekle: 2 }, "ekle"); d.olsun(!rafta(d, "cookie"), "Fiyat " + n + " yollandı ve kurabiye rafa çıktı. Fiyat 1 ile 9999 arasında olmalı."); d.olsun(/Geçersiz fiyat/.test(uyari()), "Fiyat " + n + " yollandı, \"Geçersiz fiyat\" yazmalıydı, \"" + uyari() + "\" var."); });
  d.bosalt(); d.paket({ yeni_fiyat: 5, ekle: 2 }, "ekle"); d.olsun(!rafta(d, "air") && /Eline/.test(uyari()), "El boşken Ekle'ye basıldı. \"Eline bir eşya al\" yazmalıydı, \"" + uyari() + "\" var.");
}, { esyalar: [["cookie", 5]] });
dene("1 de 9999 da geçerli fiyat", function (d) { [["cookie", 1], ["diamond", 9999]].forEach(function (x) { d.bosalt(); d.ver(x[0], 1); d.calistir(); d.paket({ yeni_fiyat: x[1], ekle: 2 }, "ekle"); d.olsun(rafta(d, x[0]), x[1] + " altın geçerli bir fiyat ama ürün rafa çıkmadı."); }); });
```

## Zor hali: satış ve günün indirimi
bravo: Fiyat tek fonksiyondan geçiyor. Kart, tutar ve kasa bu yüzden hiç anlaşmazlığa düşmüyor.
ortam: {"defter": {"altin": 50}, "esyalar": [["arrow", 20], ["bread", 3]]}

Artık fiyat tek sayı değil:

- **Satarken** fiyatın yarısı.
- **Alırken** günün ürününde dörtte bir indirim, en az 1 altın.

İkisi de aşağı yuvarlanır.

Bu hesabı kartta, tutarda ve kasada ayrı ayrı yazarsan bir gün biri unutulur: vitrinde 30 yazar, kasa 40 keser. Hesap **tek fonksiyonda** dursun, herkes ona sorsun.

`gunUrunu()`, `satiyor(p)`, eşya sayan `sayisi` ve eksilten `eksilt` hazır. Sağ üstteki düğme alış ile satış arasında geçer.

```gorev
1. `birim(p, id)`: o oyuncu için ürünün o anki tek fiyatını dönsün. `kart` onu kullanıyor; `ciz` ve `satinAl` da kullansın.
2. `sat(p, id, adet)`: aynı denetimler, üstünde yeterince yoksa `Üstünde o kadar yok`. Sonra eşyayı eksilt, altını ekle.
```

```baslangic
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function gunUrunu()
{
    var idler = Object.keys(URUNLER);

    return idler[Math.floor(Date.now() / 86400000) % idler.length];
}

function satiyor(p)
{
    return p.getStates().getString("market_kip") === "sat";
}

function birim(p, id)
{
    return URUNLER[id].fiyat;
}

function kart(ui, id, p)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(birim(p, id) + " altın", 5, 38, id === gunUrunu() && !satiyor(p) ? 0x8fce3a : 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function sayisi(p, esya)
{
    var kap = p.getInventory();
    var n = 0;

    for (var i = 0; i < kap.size(); i++)
    {
        var e = kap.getStack(i);

        if (!e.isEmpty() && e.getItem().getId() === esya) n += e.getCount();
    }

    return n;
}

function eksilt(p, esya, adet)
{
    var kap = p.getInventory();

    for (var i = 0; i < kap.size() && adet > 0; i++)
    {
        var e = kap.getStack(i);

        if (e.isEmpty() || e.getItem().getId() !== esya) continue;

        var al = Math.min(adet, e.getCount());

        e.setCount(e.getCount() - al);
        kap.setStack(i, e);
        adet -= al;
    }
}

function sat(p, id, adet)
{
    return "Satış henüz yazılmadı";
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.button(satiyor(p) ? "Alışa geç" : "Satışa geç").id("kip");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id, p);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button(satiyor(p) ? "Sat" : "Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son === "kip")
    {
        d.setString("market_kip", satiyor(p) ? "al" : "sat");
        ac(c, p, d.getString("market_tur"));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var islem = satiyor(p) ? sat : satinAl;
        var hata = islem(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aTamamdır";
    }

    ciz(p, uyari);
}
```

```cozum
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function gunUrunu()
{
    var idler = Object.keys(URUNLER);

    return idler[Math.floor(Date.now() / 86400000) % idler.length];
}

function satiyor(p)
{
    return p.getStates().getString("market_kip") === "sat";
}

function birim(p, id)
{
    var fiyat = URUNLER[id].fiyat;

    if (satiyor(p)) return Math.floor(fiyat / 2);

    return id === gunUrunu() ? Math.max(1, Math.floor(fiyat * 0.75)) : fiyat;
}

function kart(ui, id, p)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(birim(p, id) + " altın", 5, 38, id === gunUrunu() && !satiyor(p) ? 0x8fce3a : 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < birim(p, id) * adet) return "Altının yetmiyor";

    d.add("altin", -birim(p, id) * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function sayisi(p, esya)
{
    var kap = p.getInventory();
    var n = 0;

    for (var i = 0; i < kap.size(); i++)
    {
        var e = kap.getStack(i);

        if (!e.isEmpty() && e.getItem().getId() === esya) n += e.getCount();
    }

    return n;
}

function eksilt(p, esya, adet)
{
    var kap = p.getInventory();

    for (var i = 0; i < kap.size() && adet > 0; i++)
    {
        var e = kap.getStack(i);

        if (e.isEmpty() || e.getItem().getId() !== esya) continue;

        var al = Math.min(adet, e.getCount());

        e.setCount(e.getCount() - al);
        kap.setStack(i, e);
        adet -= al;
    }
}

function sat(p, id, adet)
{
    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";

    var esya = URUNLER[id].esya;

    if (sayisi(p, esya) < adet) return "Üstünde o kadar yok";

    eksilt(p, esya, adet);
    p.getStates().add("altin", birim(p, id) * adet);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 0.8);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.button(satiyor(p) ? "Alışa geç" : "Satışa geç").id("kip");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id, p);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button(satiyor(p) ? "Sat" : "Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + birim(p, secili) * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son === "kip")
    {
        d.setString("market_kip", satiyor(p) ? "al" : "sat");
        ac(c, p, d.getString("market_tur"));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var islem = satiyor(p) ? sat : satinAl;
        var hata = islem(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aTamamdır";
    }

    ciz(p, uyari);
}
```

```baska
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function gunUrunu()
{
    var idler = Object.keys(URUNLER);

    return idler[Math.floor(Date.now() / 86400000) % idler.length];
}

function satiyor(p)
{
    return p.getStates().getString("market_kip") === "sat";
}

function birim(p, id)
{
    var fiyat = URUNLER[id].fiyat;

    if (satiyor(p))
    {
        return Math.floor(fiyat * 0.5);
    }

    if (id === gunUrunu())
    {
        fiyat = Math.max(1, Math.floor(fiyat * 3 / 4));
    }

    return fiyat;
}

function kart(ui, id, p)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(birim(p, id) + " altın", 5, 38, id === gunUrunu() && !satiyor(p) ? 0x8fce3a : 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < birim(p, id) * adet) return "Altının yetmiyor";

    d.add("altin", -birim(p, id) * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function sayisi(p, esya)
{
    var kap = p.getInventory();
    var n = 0;

    for (var i = 0; i < kap.size(); i++)
    {
        var e = kap.getStack(i);

        if (!e.isEmpty() && e.getItem().getId() === esya) n += e.getCount();
    }

    return n;
}

function eksilt(p, esya, adet)
{
    var kap = p.getInventory();

    for (var i = 0; i < kap.size() && adet > 0; i++)
    {
        var e = kap.getStack(i);

        if (e.isEmpty() || e.getItem().getId() !== esya) continue;

        var al = Math.min(adet, e.getCount());

        e.setCount(e.getCount() - al);
        kap.setStack(i, e);
        adet -= al;
    }
}

function sat(p, id, adet)
{
    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";

    var esya = URUNLER[id].esya;

    if (sayisi(p, esya) < adet) return "Üstünde o kadar yok";

    eksilt(p, esya, adet);
    p.getStates().add("altin", birim(p, id) * adet);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 0.8);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.button(satiyor(p) ? "Alışa geç" : "Satışa geç").id("kip");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id, p);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button(satiyor(p) ? "Sat" : "Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + birim(p, secili) * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son === "kip")
    {
        d.setString("market_kip", satiyor(p) ? "al" : "sat");
        ac(c, p, d.getString("market_tur"));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var islem = satiyor(p) ? sat : satinAl;
        var hata = islem(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aTamamdır";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function gunUrunu()
{
    var idler = Object.keys(URUNLER);

    return idler[Math.floor(Date.now() / 86400000) % idler.length];
}

function satiyor(p)
{
    return p.getStates().getString("market_kip") === "sat";
}

function birim(p, id)
{
    var fiyat = URUNLER[id].fiyat;

    if (satiyor(p)) return Math.floor(fiyat / 2);

    return id === gunUrunu() ? Math.max(1, Math.floor(fiyat * 0.75)) : fiyat;
}

function kart(ui, id, p)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(birim(p, id) + " altın", 5, 38, id === gunUrunu() && !satiyor(p) ? 0x8fce3a : 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < u.fiyat * adet) return "Altının yetmiyor";

    d.add("altin", -u.fiyat * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function sayisi(p, esya)
{
    var kap = p.getInventory();
    var n = 0;

    for (var i = 0; i < kap.size(); i++)
    {
        var e = kap.getStack(i);

        if (!e.isEmpty() && e.getItem().getId() === esya) n += e.getCount();
    }

    return n;
}

function eksilt(p, esya, adet)
{
    var kap = p.getInventory();

    for (var i = 0; i < kap.size() && adet > 0; i++)
    {
        var e = kap.getStack(i);

        if (e.isEmpty() || e.getItem().getId() !== esya) continue;

        var al = Math.min(adet, e.getCount());

        e.setCount(e.getCount() - al);
        kap.setStack(i, e);
        adet -= al;
    }
}

function sat(p, id, adet)
{
    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";

    var esya = URUNLER[id].esya;

    if (sayisi(p, esya) < adet) return "Üstünde o kadar yok";

    eksilt(p, esya, adet);
    p.getStates().add("altin", birim(p, id) * adet);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 0.8);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.button(satiyor(p) ? "Alışa geç" : "Satışa geç").id("kip");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id, p);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button(satiyor(p) ? "Sat" : "Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + birim(p, secili) * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son === "kip")
    {
        d.setString("market_kip", satiyor(p) ? "al" : "sat");
        ac(c, p, d.getString("market_tur"));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var islem = satiyor(p) ? sat : satinAl;
        var hata = islem(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aTamamdır";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function gunUrunu()
{
    var idler = Object.keys(URUNLER);

    return idler[Math.floor(Date.now() / 86400000) % idler.length];
}

function satiyor(p)
{
    return p.getStates().getString("market_kip") === "sat";
}

function birim(p, id)
{
    var fiyat = URUNLER[id].fiyat;

    if (satiyor(p)) return Math.floor(fiyat / 2);

    return id === gunUrunu() ? Math.max(1, Math.floor(fiyat * 0.75)) : fiyat;
}

function kart(ui, id, p)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(birim(p, id) + " altın", 5, 38, id === gunUrunu() && !satiyor(p) ? 0x8fce3a : 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < birim(p, id) * adet) return "Altının yetmiyor";

    d.add("altin", -birim(p, id) * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function sayisi(p, esya)
{
    var kap = p.getInventory();
    var n = 0;

    for (var i = 0; i < kap.size(); i++)
    {
        var e = kap.getStack(i);

        if (!e.isEmpty() && e.getItem().getId() === esya) n += e.getCount();
    }

    return n;
}

function eksilt(p, esya, adet)
{
    var kap = p.getInventory();

    for (var i = 0; i < kap.size() && adet > 0; i++)
    {
        var e = kap.getStack(i);

        if (e.isEmpty() || e.getItem().getId() !== esya) continue;

        var al = Math.min(adet, e.getCount());

        e.setCount(e.getCount() - al);
        kap.setStack(i, e);
        adet -= al;
    }
}

function sat(p, id, adet)
{
    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";

    var esya = URUNLER[id].esya;

    eksilt(p, esya, adet);
    p.getStates().add("altin", birim(p, id) * adet);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 0.8);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.button(satiyor(p) ? "Alışa geç" : "Satışa geç").id("kip");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id, p);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button(satiyor(p) ? "Sat" : "Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + birim(p, secili) * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son === "kip")
    {
        d.setString("market_kip", satiyor(p) ? "al" : "sat");
        ac(c, p, d.getString("market_tur"));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var islem = satiyor(p) ? sat : satinAl;
        var hata = islem(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aTamamdır";
    }

    ciz(p, uyari);
}
```

```yanlis
var URUNLER = {
    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },
    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },
    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },
    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },
    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },
    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }
};

function gunUrunu()
{
    var idler = Object.keys(URUNLER);

    return idler[Math.floor(Date.now() / 86400000) % idler.length];
}

function satiyor(p)
{
    return p.getStates().getString("market_kip") === "sat";
}

function birim(p, id)
{
    var fiyat = URUNLER[id].fiyat;

    if (id === gunUrunu()) fiyat = Math.max(1, Math.floor(fiyat * 0.75));

    return satiyor(p) ? fiyat : fiyat;
}

function kart(ui, id, p)
{
    var u = URUNLER[id];
    var g = ui.graphics().rwh(1, 1);

    g.rect(0xff3a3b34).rwh(1, 1);
    g.text(u.ad, 5, 6, 0xffffff);
    g.text(birim(p, id) + " altın", 5, 38, id === gunUrunu() && !satiyor(p) ? 0x8fce3a : 0xffcc33);
    g.rect(0x33ffffff).rwh(1, 1).hoverOnly();

    var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);
    cizgi.rect(0xff8fce3a).rw(1).h(3);

    ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);
    ui.click().id("kart_" + id).rwh(1, 1);
}

function satinAl(p, id, adet)
{
    var u = URUNLER[id];
    var d = p.getStates();

    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";
    if (d.getNumber("altin") < birim(p, id) * adet) return "Altının yetmiyor";

    d.add("altin", -birim(p, id) * adet);
    p.giveItem(mappet.createItem(u.esya, adet));
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

    return null;
}

function sayisi(p, esya)
{
    var kap = p.getInventory();
    var n = 0;

    for (var i = 0; i < kap.size(); i++)
    {
        var e = kap.getStack(i);

        if (!e.isEmpty() && e.getItem().getId() === esya) n += e.getCount();
    }

    return n;
}

function eksilt(p, esya, adet)
{
    var kap = p.getInventory();

    for (var i = 0; i < kap.size() && adet > 0; i++)
    {
        var e = kap.getStack(i);

        if (e.isEmpty() || e.getItem().getId() !== esya) continue;

        var al = Math.min(adet, e.getCount());

        e.setCount(e.getCount() - al);
        kap.setStack(i, e);
        adet -= al;
    }
}

function sat(p, id, adet)
{
    if (!id) return "Önce bir ürün seç";
    if (!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)) return "Geçersiz istek";

    var esya = URUNLER[id].esya;

    if (sayisi(p, esya) < adet) return "Üstünde o kadar yok";

    eksilt(p, esya, adet);
    p.getStates().add("altin", birim(p, id) * adet);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 0.8);

    return null;
}

function ac(c, p, tur)
{
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.layout();
    kutu.getCurrent().rxy(0.5, 0.5).wh(232, 140).anchor(0.5);

    var ust = kutu.row(4);
    ust.getCurrent().rw(1).h(18);
    ust.button("Yemek").id("tur_yemek");
    ust.button("Silah").id("tur_silah");
    ust.button(satiyor(p) ? "Alışa geç" : "Satışa geç").id("kip");
    ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);

    var raf = kutu.column(0);
    raf.getCurrent().y(24).rw(1).h(56).scroll();
    var izgara = raf.grid(4);
    izgara.getCurrent().items(3);

    Object.keys(URUNLER).forEach(function (id)
    {
        if (URUNLER[id].tur === tur)
        {
            var hucre = izgara.layout();

            hucre.getCurrent().h(52);
            kart(hucre, id, p);
        }
    });

    kutu.label("").id("secim").y(86).rw(1).h(12);
    kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);
    kutu.button(satiyor(p) ? "Sat" : "Al").id("al").xy(76, 102).wh(60, 18);
    kutu.label("").id("uyari").y(126).rw(1).h(12);

    p.getStates().setString("market_tur", tur);
    p.getStates().setString("market_urun", "");
    p.openUI(ui, true);
    ciz(p, "");
}

function ciz(p, uyari)
{
    var ctx = p.getUIContext();
    var secili = p.getStates().getString("market_urun");
    var adet = ctx.getData().getInt("adet");
    var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;

    Object.keys(URUNLER).forEach(function (id)
    {
        var cizgi = ctx.get("sec_" + id);

        if (cizgi)
        {
            cizgi.visible(id === secili);
        }
    });

    ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + birim(p, secili) * adet + " altın" : "Bir ürün seç");
    ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");
    ctx.get("uyari").label(uyari);
    ctx.sendToPlayer();
}

function main(c)
{
    ac(c, c.getSubject(), "yemek");
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    var d = p.getStates();
    var uyari = "";

    if (son.indexOf("tur_") === 0)
    {
        ac(c, p, son.slice(4));
        return;
    }

    if (son === "kip")
    {
        d.setString("market_kip", satiyor(p) ? "al" : "sat");
        ac(c, p, d.getString("market_tur"));
        return;
    }

    if (son.indexOf("kart_") === 0)
    {
        d.setString("market_urun", son.slice(5));
    }

    if (son === "al")
    {
        var islem = satiyor(p) ? sat : satinAl;
        var hata = islem(p, d.getString("market_urun"), ctx.getData().getInt("adet"));

        uyari = hata ? "§c" + hata : "§aTamamdır";
    }

    ciz(p, uyari);
}
```

```ipucu
`sat`, `satinAl`in aynasıdır: önce iki denetim, sonra `sayisi(p, esya) < adet`, sonra `eksilt(p, esya, adet)` ve `add("altin", birim(p, id) * adet)`.
```

```denetim
var GUN = 20003 * 86400000 + 43200000;      // günün ürünü kalkan: sonuç bugüne göre değişmesin
function altin(d) { return d.oyuncu.getStates().getNumber("altin"); }
function yazi(d, id) { return d.pencere().bul(id).goz.replace(/§./g, ""); }
dene("Satınca yarı fiyatı geliyor", function (d) { d.bosalt(); d.ver("arrow", 20); d.calistir(); d.tikla("kip"); d.tikla("tur_silah"); d.tikla("kart_ok"); d.doldur("adet", 10); d.olsun(/= 10 altın/.test(yazi(d, "secim")), "Ok 2 altın, satışta 1. 10 ok için pencerede \"= 10 altın\" yazmalıydı, \"" + yazi(d, "secim") + "\" var."); d.tikla("al"); d.olsun(d.oyuncudaki("arrow") === 10 && altin(d) === 60, "20 oktan 10'u satıldı: " + d.oyuncudaki("arrow") + " ok kaldı, altın 50 iken " + altin(d) + " oldu. 10 ok ve 60 altın olmalıydı."); }, { bas: GUN, defter: { altin: 50 } });
dene("Olmayan eşya satılmıyor", function (d) { d.bosalt(); d.ver("bread", 2); d.calistir(); d.tikla("kip"); d.tikla("kart_ekmek"); d.doldur("adet", 5); d.tikla("al"); d.olsun(d.oyuncudaki("bread") === 2 && altin(d) === 50, "Üstünde 2 ekmek varken 5 ekmek satıldı: altın " + altin(d) + ", ekmek " + d.oyuncudaki("bread") + "."); d.olsun(/o kadar yok/.test(yazi(d, "uyari")), "Pencerede \"Üstünde o kadar yok\" yazmalıydı, \"" + yazi(d, "uyari") + "\" var."); }, { bas: GUN, defter: { altin: 50 } });
dene("Günün ürünü her yerde indirimli", function (d) { d.bosalt(); d.calistir(); var id = d.fonk("gunUrunu"), u = d.al("URUNLER")[id], b = Math.max(1, Math.floor(u.fiyat * 0.75)); if (u.tur !== "yemek") d.tikla("tur_" + u.tur); d.tikla("kart_" + id); d.olsun(d.pencere().yazilar.indexOf(b + " altın") >= 0, "Bugünün ürünü " + u.ad + ", kartında " + b + " altın yazmalıydı."); d.olsun(yazi(d, "secim").indexOf("= " + b + " altın") >= 0, "Kart " + b + " altın diyor, altındaki tutar \"" + yazi(d, "secim") + "\"."); d.tikla("al"); d.olsun(altin(d) === 100 - b, "Vitrinde " + b + " altın yazıyor ama kasa " + (100 - altin(d)) + " altın kesti."); }, { bas: GUN, defter: { altin: 100 } });
dene("Satarken indirim karışmıyor", function (d) { d.calistir(); d.tikla("kip"); var id = d.fonk("gunUrunu"), u = d.al("URUNLER")[id]; d.olsun(d.fonk("birim", d.oyuncu, id) === Math.floor(u.fiyat / 2), "Satışta " + u.ad + " için " + Math.floor(u.fiyat / 2) + " altın verilmeliydi, " + d.fonk("birim", d.oyuncu, id) + " veriliyor."); }, { bas: GUN, defter: { altin: 100 } });
dene("Birden çok almak ve satmak", function (d) {
  d.bosalt(); d.ver("arrow", 6); d.al("URUNLER").ok.fiyat = 10; d.calistir(); d.tikla("tur_silah"); d.tikla("kart_ok"); var gun = d.fonk("birim", d.oyuncu, "ok");
  d.doldur("adet", 3); d.olsun(new RegExp("= " + gun * 3 + " altın").test(yazi(d, "secim")), "Okun tanesi " + gun + " altın, 3 ok için pencerede \"= " + gun * 3 + " altın\" yazmalıydı, \"" + yazi(d, "secim") + "\" var.");
  d.tikla("al"); d.olsun(d.oyuncudaki("arrow") === 9 && altin(d) === 50 - gun * 3, "Tanesi " + gun + " altından 3 ok alındı, altın 50 iken " + altin(d) + " oldu. " + (50 - gun * 3) + " olmalıydı.");
  d.doldur("adet", 20); d.tikla("al"); d.olsun(/yetmiyor/.test(yazi(d, "uyari")) && d.oyuncudaki("arrow") === 9, "Paranın yetmediği 20 ok istendi. \"Altının yetmiyor\" yazmalıydı, \"" + yazi(d, "uyari") + "\" var.");
  var a = altin(d); d.tikla("kip"); d.tikla("tur_silah"); d.tikla("kart_ok"); d.doldur("adet", 9); d.tikla("al"); d.olsun(d.oyuncudaki("arrow") === 0 && altin(d) === a + 45, "Üstündeki 9 okun 9'u da tanesi 5 altından satıldı: " + d.oyuncudaki("arrow") + " ok kaldı, altın " + a + " iken " + altin(d) + " oldu. " + (a + 45) + " olmalıydı.");
}, { bas: GUN, defter: { altin: 50 } });
dene("İndirim her gün yalnız o günün ürününde", function (d) { d.calistir(); var t = d.al("URUNLER"); for (var g = 0; g < 6; g++, d.gunAtla()) { var gun = d.fonk("gunUrunu"); Object.keys(t).forEach(function (id) { var b = d.fonk("birim", d.oyuncu, id), f = t[id].fiyat, n = id === gun ? Math.max(1, Math.floor(f * 0.75)) : f; d.olsun(b === n, id === gun ? "Günün ürünü " + t[id].ad + ", fiyatı " + f + " altın. İndirimli fiyat " + n + " olmalıydı, birim " + b + " dedi. Dörtte üçünü al, aşağı yuvarla." : "O gün indirim " + t[gun].ad + " ürününde, ama " + t[id].ad + " için birim " + b + " dedi. İndirimsiz fiyatı " + n + " altın."); }); } gun = d.fonk("gunUrunu"); t[gun].fiyat = 1; d.olsun(d.fonk("birim", d.oyuncu, gun) === 1, "1 altınlık ürün indirime girince birim " + d.fonk("birim", d.oyuncu, gun) + " dedi. Bedava olmasın, en az 1 altın."); }, { bas: GUN });
```

## Kendi oyununda yap

Market artık gerçek sunucuna girebilir. Önce kendi marketine saldır.

```liste
- **Yönetici ürün eklesin** adımındaki scripti `market` adıyla kaydet, `YETKILILER` listesine kendi adını küçük harfle yaz. :: **Scriptler** bölümünde yeni script. Ad büyük harfli olsa da listede küçük yazılır.
- Kendine altın ver, bir ürün al, bakiyenin indiğini gör. :: `/mp state add @s altin 50` yaz.
- Çantanı doldurup alışveriş yap. :: Yer yoksa eşya ayağının dibine düşer. Kaybolmaz ama başkası alabilir.
- Eline bir eşya al, rafa ekle, dünyadan çıkıp yeniden gir. :: Ürün rafta kalmalı. Silindiyse `market_ek` deftere yazılmıyordur.
- Marketi bir NPC'ye ya da tetikleyici bloğa bağla. :: Oyuncu komut yazamaz, bir yere sağ tıklamalı.
```

## Son

- Ekranı tablodan kur, durumdan çiz. Tek `ciz` fonksiyonu yeter.
- Kasa sırası: denetle, öde, ver, güncelle.
- Pencereden yalnız **istek** gelir: hangi ürün, kaç tane. Fiyatı ve yetkiyi hep sunucu bilir.
- Aynı hesap iki yerde gerekiyorsa fonksiyona al.

Mappet'in kendi panelleriyle yapılacakları bitirdin. Bir yol daha var: her öğenin yerini koordinatla söylediğin, oyuncunun kendi istemcisinin çizdiği bir **tuval**. Sıradaki konu Athena UI.
