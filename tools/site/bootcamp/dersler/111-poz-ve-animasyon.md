# Poz ve animasyon
slug: poz-ve-animasyon
seviye: zor
bolum: Morph ve sahne
sure: 15
simge: iron_sword
ozet: Muhafızın kolunu, başını, gövdesini tek tek döndür; selam versin, nefes alsın, kılıç çeksin.
hedef: Koddan poz verecek, pozlar arasında yumuşak geçecek ve hareketleri zaman çizelgesine dizeceksin.

İpli bir **kukla** düşün. Kolunu kaldırırsın, bir poz olur. Başını eğersin, başka bir poz olur. Pozları peş peşe, aralarını yumuşatarak geçersen kukla canlanır.

Blockbuster modelleri de böyledir. Her uzvun bir **yeri** ve bir **açısı** vardır, hepsi morph'un `CustomPose` alanında yazar. Bugün o alanı koddan dolduracaksın.

## İlk poz
ortam: {"tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "muhafiz", "x": 0.5, "z": 3.2, "ad": "§eMuhafız", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}"}]}
bravo: Kolu kalktı, geri kalanı yerinde duruyor. Pozda her uzvu yazmak bu yüzden şart.

Uzuvların adları ve açıları:

| Uzuv | X | Y | Z |
| --- | --- | --- | --- |
| `head` | evet der gibi eğilir | hayır der gibi döner | yana yatar |
| `right_arm`, `left_arm` | eksi sayı öne ve yukarı kaldırır | kendi ekseninde burar | yana açar |
| `right_leg`, `left_leg` | eksi sayı öne atar | burar | yana açar |
| `body` | öne eğilir | belden döner | yana yatar |
| `anchor` | bütün modeli birlikte taşır ve döndürür | | |

Açı derecedir: `right_arm: [-90, 0, 0]` kolu dümdüz öne uzatır.

**Tuzak:** `CustomPose` yalnız farkları değil, **bütün** pozu anlatır. Yazmadığın uzvun yeri 0, 0, 0 sayılır, ayakta durduğu yer değil. Muhafızın parçaları birbirine girer. Bir de sayıların sonundaki `f` harfi: tam sayı yazarsan oyun listeyi okumaz, o uzuv dönmez.

`YER` tablosu `fred` modelinin ayaktaki yerleridir. `f3` üç sayıyı `f` ekleyerek yazar.

```gorev
Sağ tıkla ve parçalanan muhafıza bak. Sonra `pozNbt` içindeki döngüyü düzelt: `YER` tablosundaki **her** uzvu yazsın; `acilar` içinde olmayanların açısı `[0, 0, 0]` olsun.
```

```baslangic
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in acilar)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] });
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    v.setMorph(mappet.createMorph(veri));
}
```

```cozum
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] });
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    v.setMorph(mappet.createMorph(veri));
}
```

```ipucu
Döngü `acilar` yerine `YER` üstünde dönsün: `for (var uzuv in YER)`.
```

```ipucu
Açısı verilmemiş uzuv için: `acilar[uzuv] || [0, 0, 0]`
```

```denetim
function P(d) { return d.poz(d.npc("muhafiz")); }
dene("Uzuvlar yerli yerinde", function (d) { d.npcle("muhafiz"); var p = P(d); d.olsun(p.head.P[1] === 8 && p.body.P[1] === 8 && p.anchor.P[1] === 16, "Baş ve gövde yerinden oynadı. Yazılmayan uzvun yeri 0 sayılır, hepsini yaz."); d.olsun(p.left_leg.P[0] === 2 && p.left_arm.P[0] === 6, "Sol kol ya da bacak yerinden oynadı. Döngü YER tablosundaki bütün uzuvları dolaşmalı."); });
dene("Sağ kol havada", function (d) { d.npcle("muhafiz"); var r = P(d).right_arm.R; d.olsun(r[0] === -150, "Sağ kolun açısı " + r.join(", ") + ", ilk sayı -150 olmalıydı."); d.olsun(P(d).left_arm.R[0] === 0, "Sol kol da döndü: " + P(d).left_arm.R.join(", ")); });
dene("Kat parçaları da yazılı", function (d) { d.npcle("muhafiz"); var m = d.morfMetni(d.npc("muhafiz")); d.olsun(/outer:/.test(m) && /bodywear:/.test(m), "Pozda outer ya da bodywear yok. Skin'in üst katı (saç, ceket) onlarda durur."); });
dene("Yazılmayan uzvun açısı da üç sayı", function (d) { d.npcle("muhafiz"); var m = String(d.fonk("pozNbt", { right_arm: [-150, 0, 0] })); d.olsun(!/undefined|NaN/.test(m), "Pozun içine sayı yerine undefined yazıldı. acilar içinde olmayan uzuv için 0 değil, üç sayılık bir dizi ver: [0, 0, 0]"); });
```

```yanlis
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        if (acilar[uzuv]) parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] });
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    v.setMorph(mappet.createMorph(veri));
}
```

```yanlis
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:[" + (acilar[uzuv] || [0, 0, 0]) + "]}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] });
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    v.setMorph(mappet.createMorph(veri));
}
```

## Yumuşak geçiş
ortam: {"tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "muhafiz", "x": 0.5, "z": 3.2, "ad": "§eMuhafız", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}"}]}
bravo: Ara pozları sen yazmadın, oyun hesapladı. Kol yavaş başlıyor, hızlanıyor, yumuşak duruyor.

Kol bir anda havada belirdi, robot gibi. Aradaki yolu oyuna bırakabilirsin: morph'un `Animation` alanı "yeni poza şu kadar tickte geç" der.

```text
Animation:{Animates:1b,Duration:10,Interp:3}
```

`Duration` tick sayısıdır. `Interp` yolun **eğrisidir**:

| Sayı | Hareket |
| --- | --- |
| 0 | Hep aynı hızda, makine gibi |
| 1 | Yavaş başlar, hızla biter: vuruş |
| 2 | Hızlı başlar, yavaşlar: savuşturma |
| 3 | Yavaş başlar, yavaş biter: selam, nefes |

```gorev
`pozVer` üçüncü bilgi olarak `sure` alıyor. `veri` içine `Animation` alanını koy: süre `sure` olsun, eğri 3. Alanın biçimi: `Animation:{Animates:1b,Duration:10,Interp:3}` Kol 10 tickte kalksın.
```

```baslangic
function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));

    // Animation alanını burada ekle

    v.setMorph(mappet.createMorph(veri));
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] }, 10);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}
```

```cozum
function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));

    v.setMorph(mappet.createMorph(veri));
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] }, 10);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}
```

```ipucu
Üst satırın aynısı, başka adla: `veri.setCompound("Animation", mappet.createCompound("{...}"));`
```

```denetim
function kol(d) { return d.poz(d.npc("muhafiz")).right_arm.R[0]; }
dene("Yarı yolda yarıda", function (d) { d.npcle("muhafiz"); d.bekle(5); var n = kol(d); d.olsun(n > -149, "Beş tick sonra kol çoktan -150 derecede: geçiş yok, birden kalktı."); d.olsun(n < -40, "Beş tick sonra kol " + Math.round(n) + " derecede, yarı yolda olmalıydı."); });
dene("On tickte tamam", function (d) { d.npcle("muhafiz"); d.bekle(12); d.olsun(Math.round(kol(d)) === -150, "On iki tick sonra kol " + Math.round(kol(d)) + " derecede."); });
dene("Eğri yumuşak", function (d) { d.npcle("muhafiz"); d.bekle(1); var a = Math.abs(kol(d)); d.bekle(4); var b = Math.abs(kol(d)); d.bekle(1); var e = Math.abs(kol(d)) - b; d.olsun(a < 10, "İlk tickte kol " + Math.round(a) + " derece birden oynadı. Interp 3 yavaş başlar."); d.olsun(e > a, "Kol ortada hızlanmadı. Interp 3 olmalı."); });
```

```yanlis
function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Duration:" + sure + ",Interp:3}"));

    v.setMorph(mappet.createMorph(veri));
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] }, 10);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}
```

```yanlis
function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + "}"));

    v.setMorph(mappet.createMorph(veri));
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-150, 0, 0] }, 10);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}
```

## Yürürken bozulmasın
ortam: {"gorus": 2, "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "kontrol": ["yuru"], "yerler": [["İleri yürü", 0.5, 12.5], ["Geri yürü", 0.5, 0.5]]}
bravo: Kol senin, bacaklar oyunun. İkisi artık birbirine karışmıyor.

Şimdi aynı pozu **kendine** ver ve yürü. Kolun havada sallanıyor: oyunun kendi hareketi (yürürken kol sallama, nefes, bakılan yere dönen baş) senin pozunun **üstüne** eklenir.

Bir uzvu sabitlemek için pozuna `F:1b` yazarsın. O uzuv yalnız senin verdiğin açıda durur.

Hepsini sabitleme. Bacakları sabitlersen karakter buz üstünde kayar gibi gider, başı sabitlersen baktığın yere dönmez.

```gorev
`pozNbt` yalnız `acilar` içinde verilen uzuvlara `F:1b` eklesin. Sonra yürü ve kola bak.
```

```baslangic
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-90, 0, 0] }, 8);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```cozum
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        var sabit = acilar[uzuv] ? ",F:1b" : "";

        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + sabit + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-90, 0, 0] }, 8);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```ipucu
Ek bir yazı hazırla: `var sabit = acilar[uzuv] ? ",F:1b" : "";` ve kapanan `}` işaretinden hemen önce ekle.
```

```denetim
dene("Kol sabit", function (d) { d.calistir(); d.bekle(10); var p = d.poz(); d.olsun(p.right_arm.R[0] === -90, "Sağ kol " + p.right_arm.R[0] + " derecede, -90 olmalıydı."); d.olsun(p.right_arm.F, "Sağ kolda F:1b yok, yürürken sallanır."); });
dene("Bacaklar ve baş serbest", function (d) { d.calistir(); d.bekle(10); var p = d.poz(); d.olsun(!p.right_leg.F && !p.left_leg.F, "Bacaklar da sabitlendi: karakter kayarak gider."); d.olsun(!p.head.F, "Baş da sabitlendi: baktığın yere dönmez."); });
```

```yanlis
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + ",F:1b}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-90, 0, 0] }, 8);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```yanlis
function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + "}");
    }

    return "{F:1b,Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function main(c)
{
    pozVer(c.getSubject(), { right_arm: [-90, 0, 0] }, 8);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

## Üç pozlu selam
ortam: {"tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "muhafiz", "x": 0.5, "z": 3.2, "ad": "§eMuhafız", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}"}]}
bravo: Üç satırlık tablo, akan bir selam. Tabloyu değiştirip kendi hareketini deneyebilirsin.

Selamı bir tabloya yazarsın. Her satır bir **anahtar karedir**: hangi tickte başlar, kaç tick sürer, hangi poza gider. Aradaki kareleri oyun doldurur.

| Kare | Ne olur |
| --- | --- |
| 1 | El başa kalkar |
| 2 | El oradayken baş hafifçe eğilir |
| 3 | Her şey ilk haline iner: `{}` |

**Tuzak:** bir karenin süresi, sonraki karenin başlangıcına kadar olan zamandan **uzun** olursa hareket yarıda kesilir. Kol tam kalkamadan inmeye başlar. Kural: `t + sure`, sonraki `t` değerini geçmez.

```gorev
`SELAM` tablosunu düzelt ve tamamla: el tam kalksın (-150), baş el havadayken 20 derece eğilsin, 40 tick içinde her şey ilk haline dönsün.

1. Kare 1: `t: 0, sure: 8`, kol `[-150, 0, 20]`.
2. Kare 2: `t: 10, sure: 6`, kol olduğu gibi kalsın, baş `head: [20, 0, 0]`.
3. Kare 3: `t: 24, sure: 10`, poz `{}`.
```

```baslangic
var SELAM = [
    { t: 0, sure: 20, poz: { right_arm: [-150, 0, 20] } },
    { t: 6, sure: 10, poz: {} }
];

function oynat(c, v, kareler)
{
    kareler.forEach(function (k)
    {
        c.scheduleScript(k.t, function (c2)
        {
            pozVer(v, k.poz, k.sure);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject(), SELAM);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```cozum
var SELAM = [
    { t: 0, sure: 8, poz: { right_arm: [-150, 0, 20] } },
    { t: 10, sure: 6, poz: { right_arm: [-150, 0, 20], head: [20, 0, 0] } },
    { t: 24, sure: 10, poz: {} }
];

function oynat(c, v, kareler)
{
    kareler.forEach(function (k)
    {
        c.scheduleScript(k.t, function (c2)
        {
            pozVer(v, k.poz, k.sure);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject(), SELAM);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```ipucu
İlk satır 8 tick sürsün, ikinci kare 10. tickte başlasın.
```

```ipucu
İkinci karede kolu da yaz: `{ right_arm: [-150, 0, 20], head: [20, 0, 0] }`. Yazmazsan kol aynı anda iner.
```

```denetim
function izle(d) { var l = [], i; d.npcle("muhafiz"); for (i = 0; i < 70; i++) { l.push(d.poz(d.npc("muhafiz"))); d.bekle(1); } return l; }
dene("El tam kalkıyor", function (d) { var n = Math.min.apply(null, izle(d).map(function (p) { return p.right_arm.R[0]; })); d.olsun(n <= -145, "El en çok " + Math.round(-n) + " dereceye çıktı, sonra inmeye başladı. Karenin süresi, sonraki kareye kalan zamandan uzun."); });
dene("El havadayken baş eğiliyor", function (d) { var l = izle(d); d.olsun(l.some(function (p) { return p.head.R[0] >= 15; }), "Baş hiç eğilmedi."); d.olsun(l.some(function (p) { return p.head.R[0] >= 15 && p.right_arm.R[0] <= -140; }), "Baş eğildiğinde el çoktan inmişti. İkinci karede kolun açısını da yaz."); });
dene("Kırk tickte başa dönüyor", function (d) { var p = izle(d)[42]; d.olsun(Math.abs(p.right_arm.R[0]) < 1 && Math.abs(p.head.R[0]) < 1, "Kırk ikinci tickte kol " + Math.round(p.right_arm.R[0]) + ", baş " + Math.round(p.head.R[0]) + " derecede."); });
dene("Sıçrama yok", function (d) { var l = izle(d), n = 0; l.forEach(function (p, i) { if (i) n = Math.max(n, d.pozFark(l[i - 1], p)); }); d.olsun(n <= 45, "Bir tickte " + Math.round(n) + " derecelik sıçrama var. Süresi 0 ya da çok kısa bir kare olmalı."); });
```

```yanlis
var SELAM = [
    { t: 0, sure: 20, poz: { right_arm: [-150, 0, 20] } },
    { t: 10, sure: 20, poz: { right_arm: [-150, 0, 20], head: [20, 0, 0] } },
    { t: 20, sure: 10, poz: {} }
];

function oynat(c, v, kareler)
{
    kareler.forEach(function (k)
    {
        c.scheduleScript(k.t, function (c2)
        {
            pozVer(v, k.poz, k.sure);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject(), SELAM);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```yanlis
var SELAM = [
    { t: 0, sure: 0, poz: { right_arm: [-150, 0, 20] } },
    { t: 10, sure: 6, poz: { head: [20, 0, 0] } },
    { t: 24, sure: 10, poz: {} }
];

function oynat(c, v, kareler)
{
    kareler.forEach(function (k)
    {
        c.scheduleScript(k.t, function (c2)
        {
            pozVer(v, k.poz, k.sure);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject(), SELAM);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

## Döngünün iki ucu
Muhafız nöbette sürekli nefes alacak: hareket bitince başa sarar. Döngülü bir hareketin **ilk ve son** pozu neden aynı olmalı?

```secenek
- [x] Başa dönerken sıçramasın diye. :: Doğru. Son kare ilk kareye eşitse sarma anı görünmez. Eşit değilse her turda bir seğirme olur.
- [ ] Oyun aynı pozu iki kez hesaplamaz, tick kazanırsın. :: Hız için değil, göz için. Hesap aynı kalır.
- [ ] Yoksa döngü durur. :: Döngüyü bekletme çevirir, pozlara bakmaz. Farklı uçlarla da döner, yalnız çirkin döner.
```

## Nöbette nefes
ortam: {"taze": "kod", "tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "muhafiz", "x": 0.5, "z": 3.2, "ad": "§eMuhafız", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}"}]}
bravo: Küçük açılar, uzun süreler. Muhafız duruyor ama artık heykel değil.

Nefes iki karedir: göğüs yükselir, göğüs iner. Açılar küçük olmalı: 3, 5 derece. Büyük açı nefes değil jimnastik olur.

`nefes(c, npc, i)` tablodan `i` numaralı kareyi verir. Kare bitince bir sonrakini çağırmalı. `i % NEFES.length` tablonun sonuna gelince başa sarar.

```gorev
Tabloya nefes **verme** karesini ekle (25 tick, `{}`), sonra `nefes` içinde kare bitince sıradakini çağır.
```

```baslangic
var NEFES = [
    { sure: 25, poz: { body: [4, 0, 0], right_arm: [3, 0, 6], left_arm: [3, 0, -6] } }
];

function nefes(c, npc, i)
{
    var k = NEFES[i % NEFES.length];

    pozVer(npc, k.poz, k.sure);

    // Bu kare bitince sıradakini çağır
}

function main(c)
{
    var npc = c.getSubject();

    if (npc.getStates().has("nefes")) return;

    npc.getStates().setNumber("nefes", 1);
    nefes(c, npc, 0);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```cozum
var NEFES = [
    { sure: 25, poz: { body: [4, 0, 0], right_arm: [3, 0, 6], left_arm: [3, 0, -6] } },
    { sure: 25, poz: {} }
];

function nefes(c, npc, i)
{
    var k = NEFES[i % NEFES.length];

    pozVer(npc, k.poz, k.sure);

    c.scheduleScript(k.sure, function (c2)
    {
        nefes(c2, npc, i + 1);
    });
}

function main(c)
{
    var npc = c.getSubject();

    if (npc.getStates().has("nefes")) return;

    npc.getStates().setNumber("nefes", 1);
    nefes(c, npc, 0);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```ipucu
Kendini çağıran bekletme: `c.scheduleScript(k.sure, function (c2) { nefes(c2, npc, i + 1); });`
```

```denetim
function govde(d, n) { var l = [], i; d.npcle("muhafiz"); for (i = 0; i < n; i++) { d.bekle(1); l.push(d.poz(d.npc("muhafiz")).body.R[0]); } return l; }
dene("Göğüs iniyor da", function (d) { var l = govde(d, 60); d.olsun(Math.max.apply(null, l) > 3, "Göğüs hiç yükselmedi."); d.olsun(Math.min.apply(null, l.slice(30)) < 0.6, "Göğüs yükseldi ve orada kaldı. Tabloya ilk poza dönen bir kare ekle, nefes de sıradakini çağırsın."); });
dene("Durmadan sürüyor", function (d) { var l = govde(d, 320), n = 0; l.forEach(function (x, i) { if (i && l[i - 1] < 2 && x >= 2) n++; }); d.olsun(n >= 5, "On altı saniyede " + n + " nefes aldı, altı kadar beklenirdi."); });
dene("Sıçrama yok", function (d) { var l = govde(d, 200), n = 0; l.forEach(function (x, i) { if (i) n = Math.max(n, Math.abs(x - l[i - 1])); }); d.olsun(n < 1.5, "Göğüs bir tickte " + n.toFixed(1) + " derece zıplıyor. Bir sonraki kare, bu karenin süresi dolunca başlamalı."); });
```

```yanlis
var NEFES = [
    { sure: 25, poz: { body: [4, 0, 0], right_arm: [3, 0, 6], left_arm: [3, 0, -6] } }
];

function nefes(c, npc, i)
{
    var k = NEFES[i % NEFES.length];

    pozVer(npc, k.poz, k.sure);

    c.scheduleScript(k.sure, function (c2)
    {
        nefes(c2, npc, i + 1);
    });
}

function main(c)
{
    nefes(c, c.getSubject(), 0);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```yanlis
var NEFES = [
    { sure: 25, poz: { body: [4, 0, 0], right_arm: [3, 0, 6], left_arm: [3, 0, -6] } },
    { sure: 1, poz: {} }
];

function nefes(c, npc, i)
{
    var k = NEFES[i % NEFES.length];

    pozVer(npc, k.poz, k.sure);

    c.scheduleScript(k.sure, function (c2)
    {
        nefes(c2, npc, i + 1);
    });
}

function main(c)
{
    nefes(c, c.getSubject(), 0);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

## Kılıcı tam anında çek
ortam: {"tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "muhafiz", "x": 0.5, "z": 3.2, "ad": "§eMuhafız", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}"}]}
bravo: El kınına vardı, kılıç göründü, ses aynı anda geldi. Göz üçünü tek bir olay sayar.

Muhafız kılıç çekecek. Pozlar hazır: el önce beline iner, sonra kılıçla öne kalkar. Ama kılıç daha el beline varmadan elinde beliriyor.

Eşya, ses ve parçacık bir **ana** bağlıdır. O an zaten tablonda yazar: elin beline vardığı kare. İşi bekletmenin içine, o karenin yanına koyarsın. Süreyi sonradan değiştirirsen kılıç da ses de onunla birlikte kayar.

```gorev
Kılıcı ve sesi `main` içinden al, tabloda `is: "kilic"` yazan karenin başladığı ana taşı.
```

```baslangic
var CEK = [
    { t: 0, sure: 7, poz: { right_arm: [-30, -45, 0], body: [0, 12, 0] } },
    { t: 8, sure: 6, poz: { right_arm: [-95, 0, 0] }, is: "kilic" }
];

function kilic(c, v)
{
    var k = v.getPosition();

    v.setMainItem(mappet.createItem("minecraft:iron_sword"));
    c.getWorld().playSound("minecraft:item.armor.equip_iron", k.x, k.y, k.z, 1, 1.2);
}

function oynat(c, v, kareler)
{
    kareler.forEach(function (k)
    {
        c.scheduleScript(k.t, function (c2)
        {
            pozVer(v, k.poz, k.sure);
        });
    });
}

function main(c)
{
    var npc = c.getSubject();

    kilic(c, npc);
    oynat(c, npc, CEK);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```cozum
var CEK = [
    { t: 0, sure: 7, poz: { right_arm: [-30, -45, 0], body: [0, 12, 0] } },
    { t: 8, sure: 6, poz: { right_arm: [-95, 0, 0] }, is: "kilic" }
];

function kilic(c, v)
{
    var k = v.getPosition();

    v.setMainItem(mappet.createItem("minecraft:iron_sword"));
    c.getWorld().playSound("minecraft:item.armor.equip_iron", k.x, k.y, k.z, 1, 1.2);
}

function oynat(c, v, kareler)
{
    kareler.forEach(function (k)
    {
        c.scheduleScript(k.t, function (c2)
        {
            pozVer(v, k.poz, k.sure);

            if (k.is === "kilic") kilic(c2, v);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject(), CEK);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```ipucu
`oynat` içindeki bekletmeye bir satır: `if (k.is === "kilic") kilic(c2, v);`
```

```denetim
function eli(d) { var e = d.npc("muhafiz").getMainItem(); return e && !e.isEmpty() ? String(e.getItem().getId ? e.getItem().getId() : e.getItem()) : ""; }
dene("El beline varmadan kılıç yok", function (d) { d.npcle("muhafiz"); d.olsun(!eli(d), "Kılıç tıklar tıklamaz elinde belirdi."); d.bekle(5); d.olsun(!eli(d), "Beşinci tickte el daha yolda ama kılıç elinde."); });
dene("Kılıç el belindeyken geliyor", function (d) { d.npcle("muhafiz"); var i = 0; while (!eli(d) && i++ < 30) d.bekle(1); d.olsun(eli(d), "Kılıç hiç gelmedi."); var y = d.poz(d.npc("muhafiz")).right_arm.R[1]; d.olsun(y < -30, "Kılıç " + i + ". tickte geldi, o sırada el belinden uzaktaydı."); });
dene("Ses kılıçla aynı anda", function (d) { d.npcle("muhafiz"); var i = 0; while (!eli(d) && i++ < 30) { d.olsun(!d.ses().length, "Ses " + i + ". tickte çaldı, kılıç daha ortada yokken."); d.bekle(1); } d.olsun(d.ses().length === 1, "Kılıç çıkınca " + d.ses().length + " ses çaldı, bir tane olmalıydı."); });
```

```yanlis
var CEK = [
    { t: 0, sure: 7, poz: { right_arm: [-30, -45, 0], body: [0, 12, 0] } },
    { t: 8, sure: 6, poz: { right_arm: [-95, 0, 0] }, is: "kilic" }
];

function oynat(c, v, kareler)
{
    kareler.forEach(function (k)
    {
        c.scheduleScript(k.t, function (c2)
        {
            var y = v.getPosition();

            pozVer(v, k.poz, k.sure);
            v.setMainItem(mappet.createItem("minecraft:iron_sword"));
            c2.getWorld().playSound("minecraft:item.armor.equip_iron", y.x, y.y, y.z, 1, 1.2);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject(), CEK);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```yanlis
var CEK = [
    { t: 0, sure: 7, poz: { right_arm: [-30, -45, 0], body: [0, 12, 0] } },
    { t: 8, sure: 6, poz: { right_arm: [-95, 0, 0] } }
];

function main(c)
{
    var npc = c.getSubject();
    var k = npc.getPosition();

    CEK.forEach(function (x)
    {
        c.scheduleScript(x.t, function (c2) { pozVer(npc, x.poz, x.sure); });
    });

    c.scheduleScript(20, function (c2)
    {
        npc.setMainItem(mappet.createItem("minecraft:iron_sword"));
        c2.getWorld().playSound("minecraft:item.armor.equip_iron", k.x, k.y, k.z, 1, 1.2);
    });
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

## Zor hali: doğru elle selam
ortam: {"tetik": "npc", "kontrol": ["npcTik", "yuru"], "yerler": [["Bir yanına geç", 3.5, 2.2, 72], ["Öbür yanına geç", -2.5, 2.2, -72]], "npcler": [{"npc": "muhafiz", "x": 0.5, "z": 3.2, "ad": "§eMuhafız", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "bak": false}]}
bravo: Muhafız hep sana yakın elini kaldırıyor. Aynı hesap "arkamdan mı vuruldum" sorusunu da çözer.

Muhafız dümdüz karşıya bakıyor, sana dönmüyor. Sen hangi yanındaysan o elini kaldırsın.

"Sağ" muhafızın baktığı yöne göre değişir. Onun **sağ yanını** gösteren ok şöyle bulunur (`a`, yönünün radyan hali):

```javascript
var a = npc.getYaw() * Math.PI / 180;
var sagX = -Math.cos(a);
var sagZ = -Math.sin(a);
```

Muhafızdan oyuncuya giden ok `dx`, `dz` ise `dx * sagX + dz * sagZ` sayısı iki okun ne kadar aynı yöne baktığını söyler. Artıysa oyuncu sağda, eksiyse solda.

```gorev
`hangiKol(npc, p)` oyuncu sağdaysa `"right_arm"`, soldaysa `"left_arm"` döndürsün.

- Yönü radyana çevir: `var a = npc.getYaw() * Math.PI / 180;`
- Muhafızın sağını gösteren ok: `-Math.cos(a)`, `-Math.sin(a)`.
- Muhafızdan oyuncuya giden `dx`, `dz` ile çarpıp topla. Artıysa oyuncu sağdadır.
```

```baslangic
function hangiKol(npc, p)
{
    var n = npc.getPosition();
    var k = p.getPosition();

    return "right_arm";
}

function main(c)
{
    var npc = c.getSubject();
    var kol = hangiKol(npc, c.getObject());
    var poz = {};

    poz[kol] = [-150, 0, kol === "right_arm" ? 20 : -20];

    pozVer(npc, poz, 8);

    c.scheduleScript(25, function (c2)
    {
        pozVer(npc, {}, 10);
    });
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```cozum
function hangiKol(npc, p)
{
    var n = npc.getPosition();
    var k = p.getPosition();
    var a = npc.getYaw() * Math.PI / 180;
    var yan = (k.x - n.x) * -Math.cos(a) + (k.z - n.z) * -Math.sin(a);

    return yan > 0 ? "right_arm" : "left_arm";
}

function main(c)
{
    var npc = c.getSubject();
    var kol = hangiKol(npc, c.getObject());
    var poz = {};

    poz[kol] = [-150, 0, kol === "right_arm" ? 20 : -20];

    pozVer(npc, poz, 8);

    c.scheduleScript(25, function (c2)
    {
        pozVer(npc, {}, 10);
    });
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```ipucu
`dx` oyuncunun x'i eksi muhafızın x'i: `k.x - n.x`. Tersini yazarsan eller yer değiştirir.
```

```denetim
function kol(d, yaw, x, z) { var n = d.npc("muhafiz"), y; n._.yaw = yaw; d.isinla(x, z); n._.yaw = yaw; d.npcle("muhafiz"); d.bekle(10); y = d.poz(n); return y.right_arm.R[0] < -100 && y.left_arm.R[0] > -10 ? "sağ" : y.left_arm.R[0] < -100 && y.right_arm.R[0] > -10 ? "sol" : "hiçbir ya da iki"; }
dene("Kuzeye bakarken", function (d) { var s = kol(d, 180, 4.5, 4.5); d.olsun(s === "sağ", "Muhafız kuzeye bakıyor, sen doğusundasın, yani sağında. Ama " + s + " kolunu kaldırdı."); });
dene("Kuzeye bakarken öbür yan", function (d) { var s = kol(d, 180, -3.5, 4.5); d.olsun(s === "sol", "Muhafız kuzeye bakıyor, sen batısındasın, yani solunda. Ama " + s + " kolunu kaldırdı."); });
dene("Güneye dönünce yanlar değişiyor", function (d) { var s = kol(d, 0, 4.5, 4.5); d.olsun(s === "sol", "Muhafız güneye döndü, doğusunda duran sen artık solundasın. Ama " + s + " kolunu kaldırdı. Hesaba getYaw() girmeli."); });
dene("Güneydoğuya bakarken", function (d) { var s = kol(d, -60, -3.5, 8.5); d.olsun(s === "sağ", "Muhafız güneydoğuya bakıyor, sen güneybatısındasın, yani sağında. Ama " + s + " kolunu kaldırdı. getYaw() derece verir, Math.cos radyan ister."); });
dene("Başka yönler ve başka yerler", function (d) {
  [[-60, 4.5, 8.5, "sol"], [120, 4.5, 6.5, "sağ"], [90, 0.8, 9, "sol"], [90, 0.2, 4.2, "sağ"], [45, 3.5, 7, "sol"], [45, -4.5, 3.6, "sağ"]].forEach(function (k) {
    var n = d.npc("muhafiz")._; n.x = 20.5; n.z = -12.5; k[1] += 20; k[2] -= 15.7; var a = k[0] * Math.PI / 180, yan = (k[1] - n.x) * -Math.cos(a) + (k[2] - n.z) * -Math.sin(a), dogru = yan > 0 ? "sağ" : "sol", s = kol(d, k[0], k[1], k[2]);
    d.olsun(s === dogru, "Muhafızın yaw değeri " + k[0] + ", sen x " + k[1] + ", z " + k[2].toFixed(1) + " noktasındasın, yani " + (dogru === "sağ" ? "sağında" : "solunda") + ". Ama " + s + " kolunu kaldırdı."); d.bekle(200);
  });
});
```

```yanlis
function hangiKol(npc, p)
{
    return p.getPosition().x > npc.getPosition().x ? "right_arm" : "left_arm";
}

function main(c)
{
    var npc = c.getSubject();
    var kol = hangiKol(npc, c.getObject());
    var poz = {};

    poz[kol] = [-150, 0, 0];
    pozVer(npc, poz, 8);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

```yanlis
function hangiKol(npc, p)
{
    var n = npc.getPosition();
    var k = p.getPosition();
    var a = npc.getYaw();
    var yan = (k.x - n.x) * -Math.cos(a) + (k.z - n.z) * -Math.sin(a);

    return yan > 0 ? "right_arm" : "left_arm";
}

function main(c)
{
    var npc = c.getSubject();
    var kol = hangiKol(npc, c.getObject());
    var poz = {};

    poz[kol] = [-150, 0, 0];
    pozVer(npc, poz, 8);
}

// ---- Buradan aşağısı hazır ----

var YER = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],
    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]
};

function f3(l)
{
    return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";
}

function pozNbt(acilar)
{
    var parca = [];

    for (var uzuv in YER)
    {
        parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");
    }

    return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";
}

function pozVer(v, acilar, sure)
{
    var veri = mappet.toNBT(v.getMorph());

    veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));
    veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));
    v.setMorph(mappet.createMorph(veri));
}
```

## Kendi oyununda yap
Kendi modelinin uzuv adları ve yerleri başka olabilir. Onları tahmin etmezsin, modelden okursun.

```liste
- Modelinin yerlerini al :: Morph menüsünde modelini seç, düzenle, pozunu **özel** yap ve bir kolunu biraz oynat. Script düzenleyicisinde **Morph NBT'sini yapıştır...** ile metnini koda al. `CustomPose` içindeki her uzvun `P` değeri senin `YER` tablondur.
- Selamı dene :: Bu dersteki `SELAM` scriptini bir NPC'nin etkileşimine bağla. NPC'nin morph'u Blockbuster modeli olmalı.
- Pozlarını kütüphaneye çevir :: Beğendiğin pozları tek tabloda topla: `var POZLAR = { selam: {...}, nobet: {...} };`. Sonra yalnız adını yazarsın.
- Uzaktan bak :: İkinci bir hesapla ya da bir arkadaşınla bak: geçişler onun ekranında da akmalı.
```

## Son
Poz bir andır, animasyon anların tablosudur. Tablo elinde olunca aynı oynatıcı selamı da, nefesi de, kılıcı da oynatır.

Görünen her şey bir varlığın üstündeydi. Sonraki derste **varlık koymadan** havaya yazı asacak, sonra kamerayı oyuncunun elinden alıp geri vereceksin.

Daha fazlası: [poz kütüphanesi](teknikler/poz-kutuphanesi.md), [anahtar kareler](teknikler/anahtar-kare.md), [canlı poz](teknikler/custompose-animasyon.md)
