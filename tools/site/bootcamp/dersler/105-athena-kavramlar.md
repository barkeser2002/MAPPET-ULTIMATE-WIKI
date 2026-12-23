# Athena tuvali nedir
slug: athena-kavramlar
seviye: zor
bolum: Athena UI
sure: 12
simge: glass
ozet: Oyuncunun kendi istemcisinin çizdiği tuval, ona sormadan açınca olanlar ve ilk Athena menün.
hedef: Athena tuvalini Mappet panelinden ayıracak, ilk tuvalini açacak ve tuvali olmayan oyuncuyu da düşüneceksin.

Şimdiye kadar pencereleri Mappet çizdi. **Athena UI** ise oyuncunun bilgisayarına kurulu ayrı bir moddur ve kendi tuvalini çizer. Sen sunucudan yalnız tarif yollarsın: "Şu noktaya şu yazı, şuraya şu düğme."

Bunu **radyo yayını** gibi düşün. Sunucu yayını yapar, sesi oyuncunun evindeki alıcı çıkarır. Alıcısı olmayan evde ses çıkmaz. Yayın bozulmaz, kimse sana haber de vermez.

## Hiçbir şey olmadı
ortam: {"kontrol": ["athena"]}
bravo: Artık alıcısı olan tuvali görüyor, olmayan da neden göremediğini biliyor.

Koda bak, **Çalıştır**'a bas. Tuval kuruluyor, açılıyor... ama ekranda hiçbir şey yok. Kırmızı hata da yok.

Şimdi oyunun altındaki **Athena UI: yok** düğmesine bas, **kurulu** yazsın. Sonra yeniden çalıştır. Kod aynı, oyuncu farklı.

`p.hasAthenaUI()` oyuncuya sorar: "Sende alıcı var mı?" Cevap `true` ya da `false` gelir.

> Tuzak: Bu soruyu sormadan açarsan "script çalışmıyor" sanıp saatlerce hata ararsın. Oysa script çalıştı, oyuncuda Athena yoktu.

```gorev
Tuvali kurmadan önce sor: oyuncuda Athena UI yoksa ona sohbetten `Bu menü Athena UI ister.` yaz ve çık.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    var ui = mappet.createAthenaUI().title("Merhaba").size(220, 80);

    ui.text("Bu ekranı senin istemcin çizdi.", 110, 30).align("center");
    p.openAthenaUI(ui);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI().title("Merhaba").size(220, 80);

    ui.text("Bu ekranı senin istemcin çizdi.", 110, 30).align("center");
    p.openAthenaUI(ui);
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    var ui = mappet.createAthenaUI().title("Merhaba").size(220, 80);

    ui.text("Bu ekranı senin istemcin çizdi.", 110, 30).align("center");

    if (!p.openAthenaUI(ui))
    {
        p.send("§cBu menü Athena UI ister.");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI)
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI().title("Merhaba").size(220, 80);

    ui.text("Bu ekranı senin istemcin çizdi.", 110, 30).align("center");
    p.openAthenaUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI().title("Merhaba").size(220, 80);

    ui.text("Bu ekranı senin istemcin çizdi.", 110, 30).align("center");
    p.openAthenaUI(ui);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        return;
    }

    var ui = mappet.createAthenaUI().title("Merhaba").size(220, 80);

    ui.text("Bu ekranı senin istemcin çizdi.", 110, 30).align("center");
    p.openAthenaUI(ui);
}
```

```ipucu
`if (!p.hasAthenaUI()) { ... }` Ünlem "değilse" demek. İçinde iki satır var: `p.send(...)` ve `return;`. Parantezleri unutma: `hasAthenaUI` yalnız adı, `hasAthenaUI()` cevabı verir.
```

```denetim
dene("Athena'sı olan tuvali görüyor", function (d) { d.calistir(); d.olsun(d.tuval(), "Oyuncuda Athena UI kurulu ama tuval açılmadı."); d.olsun(!d.gordu("ister"), "Athena'sı olan oyuncuya da \"" + d.sonMesaj() + "\" yazıldı."); }, { athena: true });
dene("Athena'sı olmayan nedenini okuyor", function (d) { d.calistir(); d.olsun(d.gordu("Athena UI ister"), "Oyuncuda Athena UI yok. Sohbette \"Bu menü Athena UI ister.\" yazmalıydı, " + (d.sonMesaj() ? "\"" + d.sonMesaj() + "\" yazdı." : "hiçbir şey yazmadı.")); });
```

## Tek başına oynarken
bravo: Tuvali tek kişilik dünyada denemeye kalkma, boşuna uğraşırsın.

Bilgisayarında Athena UI kurulu. Tek oyunculu dünyanda `p.hasAthenaUI()` yazdın.

Bir ipucu: tuvalin tarifi, sunucu ile oyuncu arasındaki özel bir hattan gider. Mappet o hattı yalnız **adanmış sunucuda** kurar. Adanmış sunucu, kendi başına çalışan sunucu programıdır.

Sence ne cevap gelir?

```secenek
- [ ] `true`, çünkü mod kurulu :: Kurulu olması yetmez. Mod sunucuya "buradayım" demeli, tek oyunculuda ise o hat hiç kurulmaz.
- [x] Hep `false` :: Hat yalnız adanmış sunucuda var. Tuvali denemek için küçük bir sunucu kurman gerekir.
- [ ] Önce `false`, birkaç saniye sonra `true` :: Bu adanmış sunucuda olur: oyuncu girince modun selam vermesi birkaç saniye sürer. Tek oyunculuda selam hiç gelmez.
- [ ] Hata verir :: Hata yok, sessiz bir `false` var. Bu yüzden her tuvalin yanında bir de yedek düşünürsün.
```

## Aynı menü iki yolla
ortam: {"athena": true, "kontrol": [["fonk", "panel", "Mappet paneli"], ["fonk", "main", "Athena tuvali"], "athena"], "bloklar": [["planks", 8, 63, 6], ["planks", 9, 63, 6], ["planks", 8, 63, 7], ["planks", 9, 63, 7], ["stone", -10, 63, 4], ["stone", -9, 63, 4], ["coal_ore", -10, 63, 5], ["stone", -9, 63, 5]]}
bravo: İki pencere, tek git fonksiyonu. Biri kendini ortalıyor, ötekinde ortayı sen hesapladın.

`panel` fonksiyonu bildiğin yolculuk menüsü. Aynısını tuvale çizeceksin. **Mappet paneli** düğmesine bas, neye benzeyeceğini gör.

Tuvalde `rx`, `ry`, `anchor` **yok**. Kareli kâğıt gibidir: sol üst köşe 0, 0. Sen yalnız kaçıncı kareye koyacağını yazarsın.

- `size(240, 120)` kâğıdın boyu. Yazmazsan 320 x 240 olur. Kâğıt ekrana sığacak kadar büyütülür.
- `label("baslik", "Nereye?", 120, 14)` önce id, sonra yazı, sonra yeri. `.align("center")` yazının ortasını 120'ye getirir, `.scale(1.5)` büyütür.
- `button("koy", "Köy", x, y, genişlik, yükseklik)`. `.primary()` düğmeyi öne çıkarır.
- `rect(x, y, genişlik, yükseklik)` dolu bir kutu. İnce yaparsan çizgi olur.

Renkler adla yazılır: `accent`, `hi`, `text`, `dim`, `green`, `red`, `amber`, `white`, `black`, `panel`. Rengi oyuncunun teması belirler. Kendi rengin için `"#ffcc33"` de yazabilirsin.

> Tuzak: Düğmenin x'i sol kenarıdır, ortası değil. 240 kareye 140'lık düğmeyi ortalamak için x = (240 - 140) / 2.

```gorev
1. Başlık: id `baslik`, yazı `Nereye?`, ortada, `amber` renkte.
2. İki düğme: `koy` ve `maden`. 140 x 20, ortada, alt alta, birbirine değmesin.
```

```baslangic
var YERLER = {
    koy: { x: 8.5, z: 6.5 },
    maden: { x: -9.5, z: 4.5 }
};

function git(p, id)
{
    if (YERLER.hasOwnProperty(id))
    {
        p.setPosition(YERLER[id].x, 64, YERLER[id].z);
    }
}

// 1. yol: Mappet paneli
function panel(c)
{
    var ui = mappet.createUI(c, "panelden").background();

    ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui);
}

function panelden(c)
{
    var p = c.getSubject();

    git(p, String(p.getUIContext().getLast()));
    p.closeUI();
}

// 2. yol: Athena tuvali
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);

    // Başlık ve iki düğme

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject();

    git(p, String(c.getValue("id")));
    p.closeAthenaUI();
}
```

```cozum
var YERLER = {
    koy: { x: 8.5, z: 6.5 },
    maden: { x: -9.5, z: 4.5 }
};

function git(p, id)
{
    if (YERLER.hasOwnProperty(id))
    {
        p.setPosition(YERLER[id].x, 64, YERLER[id].z);
    }
}

// 1. yol: Mappet paneli
function panel(c)
{
    var ui = mappet.createUI(c, "panelden").background();

    ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui);
}

function panelden(c)
{
    var p = c.getSubject();

    git(p, String(p.getUIContext().getLast()));
    p.closeUI();
}

// 2. yol: Athena tuvali
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);

    ui.label("baslik", "Nereye?", 120, 14).align("center").scale(1.5).color("amber");
    ui.rect(50, 34, 140, 1).color("dim");
    ui.button("koy", "Köy", 50, 46, 140, 20).primary();
    ui.button("maden", "Maden", 50, 74, 140, 20);

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject();

    git(p, String(c.getValue("id")));
    p.closeAthenaUI();
}
```

```baska
var YERLER = {
    koy: { x: 8.5, z: 6.5 },
    maden: { x: -9.5, z: 4.5 }
};

function git(p, id)
{
    if (YERLER.hasOwnProperty(id))
    {
        p.setPosition(YERLER[id].x, 64, YERLER[id].z);
    }
}

// 1. yol: Mappet paneli
function panel(c)
{
    var ui = mappet.createUI(c, "panelden").background();

    ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui);
}

function panelden(c)
{
    var p = c.getSubject();

    git(p, String(p.getUIContext().getLast()));
    p.closeUI();
}

// 2. yol: Athena tuvali
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);

    ui.text("Nereye?", 120, 10).id("baslik").color("amber").align("center");

    Object.keys(YERLER).forEach(function (id, i)
    {
        ui.button(id, id === "koy" ? "Köy" : "Maden", (240 - 140) / 2, 30 + i * 26, 140, 20);
    });

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject();

    git(p, String(c.getValue("id")));
    p.closeAthenaUI();
}
```

```yanlis
var YERLER = {
    koy: { x: 8.5, z: 6.5 },
    maden: { x: -9.5, z: 4.5 }
};

function git(p, id)
{
    if (YERLER.hasOwnProperty(id))
    {
        p.setPosition(YERLER[id].x, 64, YERLER[id].z);
    }
}

// 1. yol: Mappet paneli
function panel(c)
{
    var ui = mappet.createUI(c, "panelden").background();

    ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui);
}

function panelden(c)
{
    var p = c.getSubject();

    git(p, String(p.getUIContext().getLast()));
    p.closeUI();
}

// 2. yol: Athena tuvali
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);

    ui.label("baslik", "Nereye?", 120, 14).align("center").scale(1.5).color("amber");
    ui.rect(50, 34, 140, 1).color("dim");
    ui.button("koy", "Köy", 120, 46, 140, 20).primary();
    ui.button("maden", "Maden", 120, 74, 140, 20);

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject();

    git(p, String(c.getValue("id")));
    p.closeAthenaUI();
}
```

```yanlis
var YERLER = {
    koy: { x: 8.5, z: 6.5 },
    maden: { x: -9.5, z: 4.5 }
};

function git(p, id)
{
    if (YERLER.hasOwnProperty(id))
    {
        p.setPosition(YERLER[id].x, 64, YERLER[id].z);
    }
}

// 1. yol: Mappet paneli
function panel(c)
{
    var ui = mappet.createUI(c, "panelden").background();

    ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui);
}

function panelden(c)
{
    var p = c.getSubject();

    git(p, String(p.getUIContext().getLast()));
    p.closeUI();
}

// 2. yol: Athena tuvali
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);

    ui.label("baslik", "Nereye?", 120, 14).align("center").scale(1.5).color("amber");
    ui.rect(50, 34, 140, 1).color("dim");
    ui.button("koy", "Köy", 50, 46, 140, 20).primary();
    ui.button("maden", "Maden", 50, 60, 140, 20);

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject();

    git(p, String(c.getValue("id")));
    p.closeAthenaUI();
}
```

```yanlis
var YERLER = {
    koy: { x: 8.5, z: 6.5 },
    maden: { x: -9.5, z: 4.5 }
};

function git(p, id)
{
    if (YERLER.hasOwnProperty(id))
    {
        p.setPosition(YERLER[id].x, 64, YERLER[id].z);
    }
}

// 1. yol: Mappet paneli
function panel(c)
{
    var ui = mappet.createUI(c, "panelden").background();

    ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui);
}

function panelden(c)
{
    var p = c.getSubject();

    git(p, String(p.getUIContext().getLast()));
    p.closeUI();
}

// 2. yol: Athena tuvali
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);

    ui.label("Nereye?", "baslik", 120, 14).align("center").scale(1.5).color("amber");
    ui.rect(50, 34, 140, 1).color("dim");
    ui.button("koy", "Köy", 50, 46, 140, 20).primary();
    ui.button("maden", "Maden", 50, 74, 140, 20);

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject();

    git(p, String(c.getValue("id")));
    p.closeAthenaUI();
}
```

```yanlis
var YERLER = {
    koy: { x: 8.5, z: 6.5 },
    maden: { x: -9.5, z: 4.5 }
};

function git(p, id)
{
    if (YERLER.hasOwnProperty(id))
    {
        p.setPosition(YERLER[id].x, 64, YERLER[id].z);
    }
}

// 1. yol: Mappet paneli
function panel(c)
{
    var ui = mappet.createUI(c, "panelden").background();

    ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);
    ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui);
}

function panelden(c)
{
    var p = c.getSubject();

    git(p, String(p.getUIContext().getLast()));
    p.closeUI();
}

// 2. yol: Athena tuvali
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);

    ui.label("baslik", "Nereye?", 120, 14).align("center").scale(1.5).color("amber");
    ui.rect(50, 34, 140, 1).color("dim");
    ui.button("koy", "Köy", 50, 46, 140, 20).rx(0.5).primary();
    ui.button("maden", "Maden", 50, 74, 140, 20);

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject();

    git(p, String(c.getValue("id")));
    p.closeAthenaUI();
}
```

```ipucu
Düğme satırı: `ui.button("koy", "Köy", 50, 46, 140, 20).primary();` İkincisi en az 20 kare aşağıda başlamalı: 46 + 20 = 66, biraz da boşluk, 74 iyi durur.
```

```denetim
dene("Başlık ortada ve amber", function (d) { d.calistir(); var t = d.acikTuval(), b = t.bul("baslik"), r = t.yer(b); d.olsun(b.yazi === "Nereye?", "baslik kimlikli yazı \"" + b.yazi + "\" diyor. label önce id'yi, sonra yazıyı ister."); d.olsun(Math.abs(r.x + r.w / 2 - 120) < 2, "Başlığın ortası x = " + Math.round(r.x + r.w / 2) + " noktasında. 240'lık tuvalin ortası 120."); d.olsun(b.renk === "amber", "Başlığın rengi amber olmalıydı, " + (b.renk ? "\"" + b.renk + "\" yazılmış." : "renk verilmemiş.")); });
dene("Düğmeler ortada ve ayrı", function (d) { d.calistir(); var t = d.acikTuval(); ["koy", "maden"].forEach(function (id) { var r = t.yer(id); d.olsun(r.w === 140 && r.h === 20, id + " düğmesi " + r.w + " x " + r.h + ", 140 x 20 olmalıydı."); d.olsun(Math.abs(r.x - 50) < 2, id + " düğmesi x = " + r.x + " noktasında başlıyor" + (r.x + r.w > t.w ? " ve tuvalden taşıyor" : "") + ". Ortalamak için (240 - 140) / 2 = 50."); }); d.olsun(!t.tasan(), "\"" + t.tasan() + "\" tuvalin dışına taşıyor. Tuval " + t.w + " x " + t.h + "."); d.olsun(!t.binen(), "Üst üste binenler var: " + t.binen() + "."); });
dene("Tuvaldeki düğmeler de götürüyor", function (d) { d.calistir(); d.tuvalBas("koy"); d.olsun(d.ben.x === 8.5, "Köy'e basıldı, x = " + d.ben.x + " noktasındasın. 8.5 olmalıydı."); d.calistir(); d.tuvalBas("maden"); d.olsun(d.ben.x === -9.5, "Maden'e basıldı, x = " + d.ben.x + " noktasındasın. -9.5 olmalıydı."); });
```

## Kapat düğmesi nerede?
ortam: {"athena": true}
bravo: Üç yüz kare yerine yüzden az öğe. Harita aynı, düğme geri geldi.

Bu tuval köyün haritasını çiziyor: `HARITA` içindeki her harf bir kare, `RENK` harfin rengi. Altında bir de **Kapat** düğmesi var. Çalıştır: haritanın altı kayıp, düğme de yok.

Kod doğru görünüyor. Say bakalım: 15 satır, 20 sütun, 300 kare. Bir tuvale en çok **200 öğe** sığar. 201'inci ve sonrası sessizce düşer, hata çıkmaz.

> Tuzak: Kaybolan hep listenin sonudur. En son eklediğin "Kapat" düğmesi ilk gidenlerden olur.

Çözüm az öğeyle aynı resmi çizmek. Haritanın çoğu çimen. Çimeni kare kare çizme, altına **tek büyük yeşil kutu** ser.

```gorev
1. Döngüden önce haritanın tamamını kaplayan yeşil bir kutu çiz: köşesi (10, 6), boyu 200 x 150.
2. Döngüde çimeni (`.`) atla, yalnız ötekileri çiz.
```

```baslangic
var HARITA = [
    "....................",
    "..^^^........~~~....",
    ".^^^^^......~~~~~...",
    "..^^^^......~~~~....",
    "...^^........~~.....",
    ".............~~.....",
    "....###......~~.....",
    "....###.....~~......",
    "............~~......",
    "...........~~..###..",
    "...........~~..###..",
    "..........~~........",
    "..........~~....^^..",
    ".........~~....^^^^.",
    ".........~~....^^^.."
];
var RENK = { ".": "green", "~": "accent", "^": "dim", "#": "amber" };
var KARE = 10;

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu harita Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("harita").title("Köyün haritası").size(220, 190);

    for (var satir = 0; satir < HARITA.length; satir++)
    {
        for (var sutun = 0; sutun < HARITA[satir].length; sutun++)
        {
            var harf = HARITA[satir].charAt(sutun);

            ui.rect(10 + sutun * KARE, 6 + satir * KARE, KARE, KARE).color(RENK[harf]);
        }
    }

    ui.button("kapat", "Kapat", 70, 164, 80, 18).primary();
    p.openAthenaUI(ui);
}

function handler(c)
{
    c.getSubject().closeAthenaUI();
}
```

```cozum
var HARITA = [
    "....................",
    "..^^^........~~~....",
    ".^^^^^......~~~~~...",
    "..^^^^......~~~~....",
    "...^^........~~.....",
    ".............~~.....",
    "....###......~~.....",
    "....###.....~~......",
    "............~~......",
    "...........~~..###..",
    "...........~~..###..",
    "..........~~........",
    "..........~~....^^..",
    ".........~~....^^^^.",
    ".........~~....^^^.."
];
var RENK = { ".": "green", "~": "accent", "^": "dim", "#": "amber" };
var KARE = 10;

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu harita Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("harita").title("Köyün haritası").size(220, 190);

    ui.rect(10, 6, 200, 150).color("green");

    for (var satir = 0; satir < HARITA.length; satir++)
    {
        for (var sutun = 0; sutun < HARITA[satir].length; sutun++)
        {
            var harf = HARITA[satir].charAt(sutun);

            if (harf !== ".")
            {
                ui.rect(10 + sutun * KARE, 6 + satir * KARE, KARE, KARE).color(RENK[harf]);
            }
        }
    }

    ui.button("kapat", "Kapat", 70, 164, 80, 18).primary();
    p.openAthenaUI(ui);
}

function handler(c)
{
    c.getSubject().closeAthenaUI();
}
```

```baska
var HARITA = [
    "....................",
    "..^^^........~~~....",
    ".^^^^^......~~~~~...",
    "..^^^^......~~~~....",
    "...^^........~~.....",
    ".............~~.....",
    "....###......~~.....",
    "....###.....~~......",
    "............~~......",
    "...........~~..###..",
    "...........~~..###..",
    "..........~~........",
    "..........~~....^^..",
    ".........~~....^^^^.",
    ".........~~....^^^.."
];
var RENK = { ".": "green", "~": "accent", "^": "dim", "#": "amber" };
var KARE = 10;

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu harita Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("harita").title("Köyün haritası").size(220, 190);

    for (var satir = 0; satir < HARITA.length; satir++)
    {
        var bas = 0;

        // Yan yana aynı harfler tek uzun kutu olur
        for (var sutun = 1; sutun <= HARITA[satir].length; sutun++)
        {
            var harf = HARITA[satir].charAt(bas);

            if (HARITA[satir].charAt(sutun) !== harf)
            {
                ui.rect(10 + bas * KARE, 6 + satir * KARE, (sutun - bas) * KARE, KARE).color(RENK[harf]);
                bas = sutun;
            }
        }
    }

    ui.button("kapat", "Kapat", 70, 164, 80, 18).primary();
    p.openAthenaUI(ui);
}

function handler(c)
{
    c.getSubject().closeAthenaUI();
}
```

```yanlis
var HARITA = [
    "....................",
    "..^^^........~~~....",
    ".^^^^^......~~~~~...",
    "..^^^^......~~~~....",
    "...^^........~~.....",
    ".............~~.....",
    "....###......~~.....",
    "....###.....~~......",
    "............~~......",
    "...........~~..###..",
    "...........~~..###..",
    "..........~~........",
    "..........~~....^^..",
    ".........~~....^^^^.",
    ".........~~....^^^.."
];
var RENK = { ".": "green", "~": "accent", "^": "dim", "#": "amber" };
var KARE = 10;

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu harita Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("harita").title("Köyün haritası").size(220, 190);

    ui.button("kapat", "Kapat", 70, 164, 80, 18).primary();

    for (var satir = 0; satir < HARITA.length; satir++)
    {
        for (var sutun = 0; sutun < HARITA[satir].length; sutun++)
        {
            var harf = HARITA[satir].charAt(sutun);

            ui.rect(10 + sutun * KARE, 6 + satir * KARE, KARE, KARE).color(RENK[harf]);
        }
    }

    p.openAthenaUI(ui);
}

function handler(c)
{
    c.getSubject().closeAthenaUI();
}
```

```yanlis
var HARITA = [
    "....................",
    "..^^^........~~~....",
    ".^^^^^......~~~~~...",
    "..^^^^......~~~~....",
    "...^^........~~.....",
    ".............~~.....",
    "....###......~~.....",
    "....###.....~~......",
    "............~~......",
    "...........~~..###..",
    "...........~~..###..",
    "..........~~........",
    "..........~~....^^..",
    ".........~~....^^^^.",
    ".........~~....^^^.."
];
var RENK = { ".": "green", "~": "accent", "^": "dim", "#": "amber" };
var KARE = 10;

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu harita Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("harita").title("Köyün haritası").size(220, 190);

    for (var satir = 0; satir < HARITA.length; satir++)
    {
        for (var sutun = 0; sutun < HARITA[satir].length; sutun++)
        {
            var harf = HARITA[satir].charAt(sutun);

            if (harf !== ".")
            {
                ui.rect(10 + sutun * KARE, 6 + satir * KARE, KARE, KARE).color(RENK[harf]);
            }
        }
    }

    ui.button("kapat", "Kapat", 70, 164, 80, 18).primary();
    p.openAthenaUI(ui);
}

function handler(c)
{
    c.getSubject().closeAthenaUI();
}
```

```yanlis
var HARITA = [
    "....................",
    "..^^^........~~~....",
    ".^^^^^......~~~~~...",
    "..^^^^......~~~~....",
    "...^^........~~.....",
    ".............~~.....",
    "....###......~~.....",
    "....###.....~~......",
    "............~~......",
    "...........~~..###..",
    "...........~~..###..",
    "..........~~........",
    "..........~~....^^..",
    ".........~~....^^^^.",
    ".........~~....^^^.."
];
var RENK = { ".": "green", "~": "accent", "^": "dim", "#": "amber" };
var KARE = 10;

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu harita Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("harita").title("Köyün haritası").size(220, 190);

    for (var satir = 0; satir < HARITA.length; satir++)
    {
        for (var sutun = 0; sutun < HARITA[satir].length; sutun++)
        {
            var harf = HARITA[satir].charAt(sutun);

            if (harf !== ".")
            {
                ui.rect(10 + sutun * KARE, 6 + satir * KARE, KARE, KARE).color(RENK[harf]);
            }
        }
    }

    ui.rect(10, 6, 200, 150).color("green");
    ui.button("kapat", "Kapat", 70, 164, 80, 18).primary();
    p.openAthenaUI(ui);
}

function handler(c)
{
    c.getSubject().closeAthenaUI();
}
```

```ipucu
Döngünün üstüne `ui.rect(10, 6, 200, 150).color("green");` Döngüde kareyi çizmeden önce `if (harf !== ".")` diye sor. Yeşil kutu önce çizilmeli: sonra çizilen üstte durur.
```

```denetim
dene("Kapat düğmesi geri geldi", function (d) { d.calistir(); var t = d.acikTuval(); d.olsun(t.varMi("kapat"), "Tuvalde " + t.ogeler.length + " öğe var, Kapat düğmesi yok. Sınır 200, sonrası düştü."); d.tuvalBas("kapat"); d.olsun(!d.tuval(), "Kapat'a basıldı ama tuval açık kaldı."); });
dene("Harita eksiksiz", function (d) { d.calistir(); var t = d.acikTuval(), h = d.al("HARITA"), renk = d.al("RENK"), r, s, k, ad = { ".": "çimen", "~": "su", "^": "dağ", "#": "ev" }; for (s = 0; s < h.length; s++) for (k = 0; k < h[s].length; k++) { r = t.renkte(15 + k * 10, 11 + s * 10); d.olsun(r === renk[h[s].charAt(k)], (s + 1) + ". satır " + (k + 1) + ". sütun " + ad[h[s].charAt(k)] + " olmalıydı (" + renk[h[s].charAt(k)] + "), " + (r ? "\"" + r + "\" renginde." : "orası boş.") + " Tuvalde " + t.ogeler.length + " öğe var."); } });
```

## Hangi iş hangi pencereye?
bravo: Soru hep aynı: oyuncu ne yapacak, bu sırada ne yapıyor olacak?

Üç yol var. **Mappet paneli** her oyuncuda çalışır ve yazı kutusu, liste, eşya gözü taşır. **Athena tuvali** güzel ve serbesttir ama yalnız düğme, kaydırıcı ve bağlantı taşır, bir de mod ister. **HUD** oyuncu yürürken görünür.

```gorev
Her işi uygun yola koy.
```

```tasi
- Klan adı yazdırmak => Mappet paneli :: Tuvalde yazı kutusu yok.
- Tek oyunculu haritanda çalışan menü => Mappet paneli :: Tek oyunculuda `hasAthenaUI()` hep `false`.
- Çantadan eşya seçtirmek => Mappet paneli :: Eşya gözü Mappet'in bileşenidir, tuvalde yok.
- W, Shift gibi tuşları resimli göstermek => Athena tuvali :: `key` öğesi tuş kapağını hazır çizer.
- Oyuncuların hepsinde Athena olan sunucunda, istemcinin temasına uyan menü => Athena tuvali :: Renk adlarını oyuncunun teması boyar. Yine de sormadan açma.
- Dövüşürken görünen can çubuğu => HUD :: Tuval de bir ekrandır, açıkken oyuncu yürüyemez.
- Koşarken inen enerji sayısı => HUD :: Panel de tuval de oyuncuyu durdurur.
```

## Zor hali: yazılı menü
ortam: {"kontrol": ["athena"], "tetik": "sohbet", "mesaj": "!yol", "bloklar": [["planks", 8, 63, 6], ["planks", 9, 63, 6], ["planks", 8, 63, 7], ["planks", 9, 63, 7], ["stone", -10, 63, 4], ["stone", -9, 63, 4], ["coal_ore", -10, 63, 5], ["stone", -9, 63, 5]]}
bravo: Kimse kapıda kalmadı. Tuvali olan basıyor, olmayan numarasını yazıyor, ikisi de aynı yere varıyor.

"Athena UI ister" demek dürüst ama oyuncuyu kapıda bırakır. Ona **yazılı menü** ver: yerleri numarayla sohbete yaz, numarasını yazsın.

Bu script her sohbet mesajında çalışır. `!yol` yazan menüyü açar. Tuval tarafı hazır.

Üç şeyi düşün:

- "2" yazan herkes menü istemiyor. Yalnız **menüsü açık** oyuncunun sayısını dinle. `mappet.set("yol." + ad, Date.now())` açılış anını saklar.
- Menü eskir. 20 saniye geçtiyse artık o bir sohbet mesajıdır.
- Sayı menüye gittiyse sohbete düşmesin: `c.cancel()`.

```gorev
1. `yazili`: her yeri `1. Köy` gibi numarayla yaz, açılış anını sakla.
2. `numara`: menü açıksa ve süresi dolmadıysa o yere götür, sonra menüyü kapat. Olmayan numarada `1 ile 3 arası bir sayı yaz.` de, menü açık kalsın.
3. Menüye giden numara sohbete düşmesin (`c.cancel()`). Sayı olmayan mesaja hiç karışma.
```

```baslangic
var YERLER = [
    { ad: "Köy", x: 8.5, z: 6.5 },
    { ad: "Maden", x: -9.5, z: 4.5 },
    { ad: "Tepe", x: 0.5, z: 9.5 }
];
var SURE = 20 * 1000;

function git(p, no)
{
    var yer = YERLER[no];

    if (!yer)
    {
        return false;
    }

    p.setPosition(yer.x, 64, yer.z);
    p.sendActionBar("§a" + yer.ad);

    return true;
}

function main(c)
{
    var p = c.getSubject();
    var mesaj = String(c.getValue("message") || "").trim();

    if (mesaj !== "!yol")
    {
        numara(c, p, mesaj);
        return;
    }

    c.cancel();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yazili(p);
    }
}

function yazili(p)
{
    p.send("§cBu menü Athena UI ister.");
}

function numara(c, p, mesaj)
{
    // Menüsü açık olan oyuncunun yazdığı numara
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "handler").id("yol").title("Yolculuk").size(220, 40 + YERLER.length * 26);

    ui.text("Nereye gidelim?", 110, 8).align("center").color("amber");

    YERLER.forEach(function (yer, i)
    {
        ui.button("yer_" + i, yer.ad, 40, 26 + i * 26, 140, 20);
    });

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (String(c.getValue("kind")) === "button")
    {
        git(p, Number(String(c.getValue("id")).slice(4)));
        p.closeAthenaUI();
    }
}
```

```cozum
var YERLER = [
    { ad: "Köy", x: 8.5, z: 6.5 },
    { ad: "Maden", x: -9.5, z: 4.5 },
    { ad: "Tepe", x: 0.5, z: 9.5 }
];
var SURE = 20 * 1000;

function git(p, no)
{
    var yer = YERLER[no];

    if (!yer)
    {
        return false;
    }

    p.setPosition(yer.x, 64, yer.z);
    p.sendActionBar("§a" + yer.ad);

    return true;
}

function main(c)
{
    var p = c.getSubject();
    var mesaj = String(c.getValue("message") || "").trim();

    if (mesaj !== "!yol")
    {
        numara(c, p, mesaj);
        return;
    }

    c.cancel();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yazili(p);
    }
}

function yazili(p)
{
    p.send("§e§lNereye gidelim?");

    YERLER.forEach(function (yer, i)
    {
        p.send("§e" + (i + 1) + ". §f" + yer.ad);
    });

    p.send("§7Numarasını sohbete yaz.");
    mappet.set("yol." + p.getName(), Date.now());
}

function numara(c, p, mesaj)
{
    var acildi = Number(mappet.get("yol." + p.getName()) || 0);

    if (Date.now() - acildi > SURE || !/^[0-9]+$/.test(mesaj))
    {
        return;
    }

    c.cancel();

    if (git(p, Number(mesaj) - 1))
    {
        mappet.set("yol." + p.getName(), 0);
    }
    else
    {
        p.send("§c1 ile " + YERLER.length + " arası bir sayı yaz.");
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "handler").id("yol").title("Yolculuk").size(220, 40 + YERLER.length * 26);

    ui.text("Nereye gidelim?", 110, 8).align("center").color("amber");

    YERLER.forEach(function (yer, i)
    {
        ui.button("yer_" + i, yer.ad, 40, 26 + i * 26, 140, 20);
    });

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (String(c.getValue("kind")) === "button")
    {
        git(p, Number(String(c.getValue("id")).slice(4)));
        p.closeAthenaUI();
    }
}
```

```yanlis
var YERLER = [
    { ad: "Köy", x: 8.5, z: 6.5 },
    { ad: "Maden", x: -9.5, z: 4.5 },
    { ad: "Tepe", x: 0.5, z: 9.5 }
];
var SURE = 20 * 1000;

function git(p, no)
{
    var yer = YERLER[no];

    if (!yer)
    {
        return false;
    }

    p.setPosition(yer.x, 64, yer.z);
    p.sendActionBar("§a" + yer.ad);

    return true;
}

function main(c)
{
    var p = c.getSubject();
    var mesaj = String(c.getValue("message") || "").trim();

    if (mesaj !== "!yol")
    {
        numara(c, p, mesaj);
        return;
    }

    c.cancel();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yazili(p);
    }
}

function yazili(p)
{
    p.send("§e§lNereye gidelim?");

    YERLER.forEach(function (yer, i)
    {
        p.send("§e" + (i + 1) + ". §f" + yer.ad);
    });

    p.send("§7Numarasını sohbete yaz.");
    mappet.set("yol." + p.getName(), Date.now());
}

function numara(c, p, mesaj)
{
    var acildi = Number(mappet.get("yol." + p.getName()) || 0);

    if (!/^[0-9]+$/.test(mesaj))
    {
        return;
    }

    c.cancel();

    if (git(p, Number(mesaj) - 1))
    {
        mappet.set("yol." + p.getName(), 0);
    }
    else
    {
        p.send("§c1 ile " + YERLER.length + " arası bir sayı yaz.");
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "handler").id("yol").title("Yolculuk").size(220, 40 + YERLER.length * 26);

    ui.text("Nereye gidelim?", 110, 8).align("center").color("amber");

    YERLER.forEach(function (yer, i)
    {
        ui.button("yer_" + i, yer.ad, 40, 26 + i * 26, 140, 20);
    });

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (String(c.getValue("kind")) === "button")
    {
        git(p, Number(String(c.getValue("id")).slice(4)));
        p.closeAthenaUI();
    }
}
```

```yanlis
var YERLER = [
    { ad: "Köy", x: 8.5, z: 6.5 },
    { ad: "Maden", x: -9.5, z: 4.5 },
    { ad: "Tepe", x: 0.5, z: 9.5 }
];
var SURE = 20 * 1000;

function git(p, no)
{
    var yer = YERLER[no];

    if (!yer)
    {
        return false;
    }

    p.setPosition(yer.x, 64, yer.z);
    p.sendActionBar("§a" + yer.ad);

    return true;
}

function main(c)
{
    var p = c.getSubject();
    var mesaj = String(c.getValue("message") || "").trim();

    if (mesaj !== "!yol")
    {
        numara(c, p, mesaj);
        return;
    }

    c.cancel();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yazili(p);
    }
}

function yazili(p)
{
    p.send("§e§lNereye gidelim?");

    YERLER.forEach(function (yer, i)
    {
        p.send("§e" + (i + 1) + ". §f" + yer.ad);
    });

    p.send("§7Numarasını sohbete yaz.");
    mappet.set("yol." + p.getName(), Date.now());
}

function numara(c, p, mesaj)
{
    var acildi = Number(mappet.get("yol." + p.getName()) || 0);

    if (Date.now() - acildi > SURE || !/^[0-9]+$/.test(mesaj))
    {
        return;
    }

    c.cancel();

    if (git(p, Number(mesaj)))
    {
        mappet.set("yol." + p.getName(), 0);
    }
    else
    {
        p.send("§c1 ile " + YERLER.length + " arası bir sayı yaz.");
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "handler").id("yol").title("Yolculuk").size(220, 40 + YERLER.length * 26);

    ui.text("Nereye gidelim?", 110, 8).align("center").color("amber");

    YERLER.forEach(function (yer, i)
    {
        ui.button("yer_" + i, yer.ad, 40, 26 + i * 26, 140, 20);
    });

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (String(c.getValue("kind")) === "button")
    {
        git(p, Number(String(c.getValue("id")).slice(4)));
        p.closeAthenaUI();
    }
}
```

```yanlis
var YERLER = [
    { ad: "Köy", x: 8.5, z: 6.5 },
    { ad: "Maden", x: -9.5, z: 4.5 },
    { ad: "Tepe", x: 0.5, z: 9.5 }
];
var SURE = 20 * 1000;

function git(p, no)
{
    var yer = YERLER[no];

    if (!yer)
    {
        return false;
    }

    p.setPosition(yer.x, 64, yer.z);
    p.sendActionBar("§a" + yer.ad);

    return true;
}

function main(c)
{
    var p = c.getSubject();
    var mesaj = String(c.getValue("message") || "").trim();

    if (mesaj !== "!yol")
    {
        numara(c, p, mesaj);
        return;
    }

    c.cancel();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yazili(p);
    }
}

function yazili(p)
{
    p.send("§e§lNereye gidelim?");

    YERLER.forEach(function (yer, i)
    {
        p.send("§e" + (i + 1) + ". §f" + yer.ad);
    });

    p.send("§7Numarasını sohbete yaz.");
    mappet.set("yol." + p.getName(), Date.now());
}

function numara(c, p, mesaj)
{
    var acildi = Number(mappet.get("yol." + p.getName()) || 0);

    if (Date.now() - acildi > SURE || !/^[0-9]+$/.test(mesaj))
    {
        return;
    }

    if (git(p, Number(mesaj) - 1))
    {
        mappet.set("yol." + p.getName(), 0);
    }
    else
    {
        p.send("§c1 ile " + YERLER.length + " arası bir sayı yaz.");
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "handler").id("yol").title("Yolculuk").size(220, 40 + YERLER.length * 26);

    ui.text("Nereye gidelim?", 110, 8).align("center").color("amber");

    YERLER.forEach(function (yer, i)
    {
        ui.button("yer_" + i, yer.ad, 40, 26 + i * 26, 140, 20);
    });

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (String(c.getValue("kind")) === "button")
    {
        git(p, Number(String(c.getValue("id")).slice(4)));
        p.closeAthenaUI();
    }
}
```

```yanlis
var YERLER = [
    { ad: "Köy", x: 8.5, z: 6.5 },
    { ad: "Maden", x: -9.5, z: 4.5 },
    { ad: "Tepe", x: 0.5, z: 9.5 }
];
var SURE = 20 * 1000;

function git(p, no)
{
    var yer = YERLER[no];

    if (!yer)
    {
        return false;
    }

    p.setPosition(yer.x, 64, yer.z);
    p.sendActionBar("§a" + yer.ad);

    return true;
}

function main(c)
{
    var p = c.getSubject();
    var mesaj = String(c.getValue("message") || "").trim();

    if (mesaj !== "!yol")
    {
        numara(c, p, mesaj);
        return;
    }

    c.cancel();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yazili(p);
    }
}

function yazili(p)
{
    p.send("§e§lNereye gidelim?");

    YERLER.forEach(function (yer, i)
    {
        p.send("§e" + (i + 1) + ". §f" + yer.ad);
    });

    p.send("§7Numarasını sohbete yaz.");
    mappet.set("yol." + p.getName(), Date.now());
}

function numara(c, p, mesaj)
{
    var acildi = Number(mappet.get("yol." + p.getName()) || 0);

    if (Date.now() - acildi > SURE || !/^[0-9]+$/.test(mesaj))
    {
        return;
    }

    c.cancel();

    if (!git(p, Number(mesaj) - 1))
    {
        p.send("§c1 ile " + YERLER.length + " arası bir sayı yaz.");
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "handler").id("yol").title("Yolculuk").size(220, 40 + YERLER.length * 26);

    ui.text("Nereye gidelim?", 110, 8).align("center").color("amber");

    YERLER.forEach(function (yer, i)
    {
        ui.button("yer_" + i, yer.ad, 40, 26 + i * 26, 140, 20);
    });

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();

    if (String(c.getValue("kind")) === "button")
    {
        git(p, Number(String(c.getValue("id")).slice(4)));
        p.closeAthenaUI();
    }
}
```

```ipucu
`numara`nın başı: `var acildi = Number(mappet.get("yol." + p.getName()) || 0);` Sonra tek `if` ile iki şeyi ele: süresi geçmişse ya da mesaj sayı değilse `return;`. Oyuncu 1'den sayar, dizi 0'dan: `Number(mesaj) - 1`.
```

```denetim
dene("Tuvali olmayan listeyi görüyor", function (d) { d.yaz("!yol"); d.olsun(!d.tuval(), "Athena'sı olmayan oyuncuda tuval açıldı."); ["1. Köy", "2. Maden", "3. Tepe"].forEach(function (s) { d.olsun(d.gordu(s), "Sohbette \"" + s + "\" satırı olmalıydı. Son yazılan: \"" + d.sonMesaj() + "\""); }); var s = d.yaz("2"); d.olsun(d.ben.x === -9.5, "Menüde 2 yazıldı, Maden x = -9.5 noktasında ama sen x = " + d.ben.x + " noktasındasın."); d.olsun(s.iptal, "Seçilen numara sohbete de düştü, herkes \"2\" yazdığını gördü. c.cancel() gerekir."); });
dene("Menü yokken sayı yalnız sohbettir", function (d) { var s = d.yaz("1"); d.olsun(d.ben.x === 0.5 && !s.iptal, "Menü hiç açılmadan \"1\" yazan oyuncu " + (d.ben.x === 0.5 ? "sohbete yazamadı." : "Köy'e uçtu.")); d.yaz("!yol"); d.yaz("1"); d.olsun(d.ben.x === 8.5, "Menü açıkken 1 yazıldı ama Köy'e gitmedin."); d.yaz("2"); d.olsun(d.ben.x === 8.5, "Köy'ü seçtikten sonra \"2\" yazmak seni yeniden götürdü. Seçimden sonra menü kapanmalı."); });
dene("Eskimiş menü dinlenmiyor", function (d) { d.yaz("!yol"); d.bekle(30 * 20); var s = d.yaz("1"); d.olsun(d.ben.x === 0.5 && !s.iptal, "Menü 30 saniye önce açıldı, süresi 20 saniye. \"1\" yazmak artık seni götürmemeli."); });
dene("Yanlış numara menüyü bozmuyor", function (d) { d.yaz("!yol"); d.yaz("7"); d.olsun(d.gordu("1 ile 3 arası"), "7 numara yok. \"1 ile 3 arası bir sayı yaz.\" yazmalıydı, \"" + d.sonMesaj() + "\" yazdı."); d.yaz("1"); d.olsun(d.ben.x === 8.5, "Yanlış numaradan sonra 1 yazıldı ama Köy'e gitmedin. Menü açık kalmalıydı."); });
dene("Menü açıkken sohbet sürüyor", function (d) { d.yaz("!yol"); d.temizle(); ["merhaba", "2 dakika"].forEach(function (m) { var s = d.yaz(m); d.olsun(!s.iptal && !d.gordu("1 ile 3 arası"), "Menü açıkken sohbete \"" + m + "\" yazıldı ve " + (s.iptal ? "mesaj kayboldu" : "numara uyarısı geldi") + ". Yalnız sayıdan oluşan mesajı dinle: /^[0-9]+$/.test(mesaj)"); d.olsun(d.ben.x === 0.5, "\"" + m + "\" yazan oyuncu ışınlandı."); }); });
```

## Kendi oyununda yap

Tuval için küçük bir adanmış sunucu gerekir: Mappet 1.3.18 ya da üstü. Oyuncuda da athena-ui 1.6.0 ya da üstü kurulu olmalı. Sunucun yoksa yazılı menüyü tek oyunculu dünyanda da deneyebilirsin.

```liste
- Tek oyunculu dünyanda ilk adımdaki scripti çalıştır. :: `/mp script exec @s <script adı>` yaz. Athena kurulu olsa bile kırmızı yazıyı görmelisin.
- Yazılı menüyü sohbete bağla, `!yol` yaz, sonra bir numara yaz. :: **Sunucu ayarları** bölümünde **Oyuncu: sohbet mesajı** satırını seç, scripti ekle.
- Yerleri kendi haritana göre değiştir. :: F3 ekranındaki koordinatları `YERLER` tablosuna yaz. `git` içindeki 64 yüksekliğini de unutma.
- Sunucunda, Athena kurulu istemciyle `!yol` yaz. :: Girer girmez değil, birkaç saniye sonra yaz. Mod sunucuya selam vermeden `hasAthenaUI()` `false` döner.
```

## Son

- Tuvali oyuncunun istemcisi çizer. Sunucu yalnız tarif yollar.
- Önce `hasAthenaUI()` sor. Tek oyunculuda hep `false`, girişten sonraki ilk saniyelerde de `false`.
- Tuvalde `rx` ve `anchor` yok: köşesi 0, 0 olan kareli kâğıt.
- En çok 200 öğe. Fazlası sessizce düşer, önce son eklenenler.
- Yazı kutusu gerekiyorsa Mappet paneli, yürürken görünecekse HUD.

Düğmeler çalıştı ama olayların yarısını henüz görmedin. Sıradaki derste kaydırıcı, bağlantı ve kapanış haberlerini okuyacak, tek iş koduyla iki menüyü birden çalıştıracaksın.
