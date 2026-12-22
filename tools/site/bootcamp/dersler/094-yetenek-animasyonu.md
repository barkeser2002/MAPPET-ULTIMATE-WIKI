# Yeteneğe animasyon ver
slug: yetenek-animasyonu
seviye: zor
bolum: Yetenek sistemi
sure: 15
simge: diamond_sword
ozet: Kılıcını kaldır, yere vur, doğrul: ses, dalga ve sarsıntı tam vuruş anında gelsin.
hedef: Bir yeteneği hazırlık, vuruş ve toparlanma olarak bölecek, her parçayı kendi tickinde oynatacaksın.

Balyozla çivi çakan birini izle. Önce balyozu **kaldırır**. Sonra **indirir**, bir anda. Sonra **doğrulur**. Kaldırmadan vurursa kimse o vuruşa inanmaz.

Oyundaki iyi yetenekler de böyledir. Bugün üç bölümlü bir yer sarsma yeteneği yapacaksın. Karaktere yandan bakacaksın, hareketi rahat görürsün.

## Üç bölüm
Her yetenekte üç bölüm vardır:

- **Hazırlık:** rakip ne geleceğini görür ve kaçabilir.
- **Vuruş:** etki buradadır, çok kısadır.
- **Toparlanma:** yeteneği kullanan savunmasız kalır, bedelini öder.

```gorev
Her işi ait olduğu bölüme taşı.
```

```tasi
- Kılıç iki elle başın üstüne kalkar => Hazırlık :: Rakibe "bir şey geliyor" der.
- Yürüyüş yavaşlar => Hazırlık :: Baştan yavaşlar, toparlanmanın sonuna kadar sürer. Güçlü yeteneğin bir bedeli olsun.
- Zombiler hasar alır => Vuruş :: Hasar, kılıcın yere değdiği anda verilir.
- Patlama sesi çalar, ekran sarsılır => Vuruş :: Göz ve kulak aynı anda aynı şeyi duymalı.
- Karakter yavaşça doğrulur => Toparlanma :: Bu sürede karşılık yiyebilir.
- Hız geri verilir => Toparlanma :: Aldığın her şeyi burada geri verirsin.
```

## Çizelgeyi oynat
ortam: {"dunya": "meydan", "elde": "iron_sword"}
bravo: Tablo ne zaman sorusuna, işler ne sorusuna cevap veriyor. Süreyi değiştirmek için tek sayıya dokunursun.

Bölümleri bir tabloya yazarsın: kaçıncı tickte hangi iş. İşler ayrı bir kutuda durur, tablodaki ad işi bulur. Oynatıcı ikisini birleştirir.

Bekleyen işte oyuncuyu **adıyla** yeniden bulursun. Arada oyundan çıkmış olabilir.

```gorev
Şu an üç iş aynı anda çalışıyor. `oynat` her satırı kendi `t` tickinde çalıştırsın. Oyuncu çıkmışsa hiçbir şey yapmasın.
```

```baslangic
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        p.sendActionBar("§eHazırlık");
    },
    vur: function (c, p)
    {
        p.sendActionBar("§cVuruş");
    },
    toparlan: function (c, p)
    {
        p.sendActionBar("§7Toparlanma");
    }
};

function oynat(c, p)
{
    CIZELGE.forEach(function (satir)
    {
        ISLER[satir.is](c, p);
    });
}

function main(c)
{
    oynat(c, c.getSubject());
}
```

```cozum
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        p.sendActionBar("§eHazırlık");
    },
    vur: function (c, p)
    {
        p.sendActionBar("§cVuruş");
    },
    toparlan: function (c, p)
    {
        p.sendActionBar("§7Toparlanma");
    }
};

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject());
}
```

```ipucu
Döngünün içine: `c.scheduleScript(satir.t, function (c2) { ... });`
```

```ipucu
İçeride oyuncuyu bul: `var o = c2.getServer().getPlayer(ad);`, sonra `if (o) ISLER[satir.is](c2, o);`
```

```denetim
function say(d) { return d.aksiyon().length; }
dene("İşler sırayla geliyor", function (d) { d.calistir(); d.bekle(8); d.olsun(say(d) === 1, "Sekizinci tickte " + say(d) + " iş çalışmış, yalnız hazırlık olmalıydı."); d.bekle(8); d.olsun(say(d) === 2, "On altıncı tickte " + say(d) + " iş çalışmış, hazırlık ve vuruş olmalıydı."); d.bekle(20); d.olsun(say(d) === 3, "Otuz altıncı tickte " + say(d) + " iş çalışmış, üçü de olmalıydı."); });
dene("Vuruş 12. tickte", function (d) { d.calistir(); d.bekle(11); d.olsun(say(d) === 1, "Vuruş 12. tickten önce geldi."); d.bekle(3); d.olsun(say(d) === 2, "On dördüncü tick oldu, vuruş gelmedi. t tick sayısıdır, saniye değil."); });
dene("Çıkan oyuncuda durur", function (d) { d.calistir(); d.bekle(5); d.cik(); d.bekle(40); d.olsun(say(d) === 1, "Oyuncu 5. tickte çıktı ama işler sürdü: " + say(d) + " iş çalıştı."); });
```

```yanlis
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { p.sendActionBar("§eHazırlık"); },
    vur: function (c, p) { p.sendActionBar("§cVuruş"); },
    toparlan: function (c, p) { p.sendActionBar("§7Toparlanma"); }
};

function oynat(c, p)
{
    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            ISLER[satir.is](c2, p);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject());
}
```

```yanlis
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { p.sendActionBar("§eHazırlık"); },
    vur: function (c, p) { p.sendActionBar("§cVuruş"); },
    toparlan: function (c, p) { p.sendActionBar("§7Toparlanma"); }
};

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t * 20, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

function main(c)
{
    oynat(c, c.getSubject());
}
```

## Ağırlık ver
ortam: {"dunya": "meydan", "elde": "iron_sword", "gorus": 1, "yandan": true, "taze": true, "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}"}
bravo: Yavaş kalktı, hızlı indi. Ağırlık hissi bu farktan geliyor.

Şimdi beden konuşsun. Pozları **Poz ve animasyon** dersinde kuracaksın; burada `pozVer` hazır:

```javascript
pozVer(p, POZ.hazir, 10);
```

Üçüncü değer geçişin kaç tick sürdüğüdür. Ağırlık hissini **o sayı** verir:

| Bölüm | Süre | His |
| --- | --- | --- |
| Hazırlık | 10 tick | Kılıç ağır, zor kalkıyor |
| Vuruş | 3 tick | Bir anda iniyor |
| Toparlanma | 12 tick | Yorgun doğruluyor |

Süre, sonraki satıra kalan zamandan uzun olursa poz yarıda kesilir.

```gorev
Üç işin içine poz koy: `hazirlan` `POZ.hazir`, `vur` `POZ.inik`, `toparlan` `POZ.duz`. Süreleri tablodan al.
```

```baslangic
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
    },
    vur: function (c, p)
    {
    },
    toparlan: function (c, p)
    {
    }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        pozVer(p, POZ.hazir, 10);
    },
    vur: function (c, p)
    {
        pozVer(p, POZ.inik, 3);
    },
    toparlan: function (c, p)
    {
        pozVer(p, POZ.duz, 12);
    }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
`hazirlan` içine: `pozVer(p, POZ.hazir, 10);`. Ötekiler aynı kalıpla.
```

```denetim
function kol(d) { return Math.round(d.poz().right_arm.R[0]); }
dene("Kılıç tam kalkıyor", function (d) { d.calistir(); d.bekle(11); d.olsun(kol(d) <= -160, "On birinci tickte kol " + kol(d) + " derecede, -165 olmalıydı. Hazırlığın süresi 12 tickten kısa olmalı."); });
dene("Bir anda iniyor", function (d) { d.calistir(); d.bekle(17); d.olsun(kol(d) >= -45, "On yedinci tickte kol hâlâ " + kol(d) + " derecede. Vuruş 3 tick sürmeli."); });
dene("Ama ışınlanmıyor", function (d) { d.calistir(); var a, b, n = 0, i; for (i = 0; i < 50; i++) { a = kol(d); d.bekle(1); b = kol(d); n = Math.max(n, Math.abs(a - b)); } d.olsun(n < 90, "Kol bir tickte " + n + " derece birden atladı. Süre verilmezse ya da 0 olursa ara pozlar kaybolur."); });
dene("Sonunda ayakta", function (d) { d.calistir(); d.bekle(46); d.olsun(Math.abs(kol(d)) < 2, "46. tickte kol " + kol(d) + " derecede, inmiş olmalıydı."); });
```

```yanlis
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { pozVer(p, POZ.hazir, 20); },
    vur: function (c, p) { pozVer(p, POZ.inik, 20); },
    toparlan: function (c, p) { pozVer(p, POZ.duz, 20); }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { pozVer(p, POZ.hazir, 10); },
    vur: function (c, p) { pozVer(p, POZ.inik, 0); },
    toparlan: function (c, p) { pozVer(p, POZ.duz, 12); }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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

## Etki kılıç değince
ortam: {"dunya": "meydan", "elde": "iron_sword", "gorus": 1, "yandan": true, "taze": true, "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hasarSayisi": true, "varliklar": [["zombie", 0.5, 3.4, {"yaw": 180}], ["zombie", 2.4, 2.6, {"yaw": 140}], ["zombie", -1.5, 2.8, {"yaw": 220}]]}
bravo: Kılıç yere değdi, aynı tickte ses, toz ve hasar geldi. Rakip de artık neden vurulduğunu görüyor.

Bu haliyle zombiler, kılıç daha kalkarken hasar alıyor. Oyuncu olsalardı "bana ne vurdu?" derlerdi. Etkiyi hazırlıkta vermek en sık yapılan yetenek hatasıdır.

Etki `vur` ile **aynı** tickte de olmamalı. O tickte kılıç inmeye daha yeni **başlar**, yere 3 tick sonra değer. Etkiye kendi satırını verirsin.

```gorev
`etki(c, p)` çağrısını hazırlıktan çıkar. Tabloya `{ t: 15, is: "degdi" }` satırını, `ISLER` içine `degdi` işini ekle; etki orada olsun.
```

```baslangic
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        pozVer(p, POZ.hazir, 10);
        etki(c, p);
    },
    vur: function (c, p)
    {
        pozVer(p, POZ.inik, 3);
    },
    toparlan: function (c, p)
    {
        pozVer(p, POZ.duz, 12);
    }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        pozVer(p, POZ.hazir, 10);
    },
    vur: function (c, p)
    {
        pozVer(p, POZ.inik, 3);
    },
    degdi: function (c, p)
    {
        etki(c, p);
    },
    toparlan: function (c, p)
    {
        pozVer(p, POZ.duz, 12);
    }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
Yeni iş ötekilerle aynı biçimdedir: `degdi: function (c, p) { etki(c, p); }`. Aradaki virgülü unutma.
```

```denetim
function zom(d) { return d.ortam.varliklar.filter(function (v) { return v._.tur === "zombie"; }); }
function yarali(d) { return zom(d).filter(function (v) { return v._.can < 20; }).length; }
dene("Kılıç inmeden kimse yaralanmıyor", function (d) { var i; d.calistir(); for (i = 0; i < 14; i++) { d.olsun(!yarali(d), i + ". tickte " + yarali(d) + " zombi hasar aldı, kılıç daha yere değmemişti."); d.bekle(1); } });
dene("Değince hepsi vuruluyor", function (d) { d.calistir(); d.bekle(18); d.olsun(yarali(d) === 3, "Kılıç yere değdi, 3 zombiden " + yarali(d) + " tanesi hasar aldı."); });
dene("Ses de tam o anda", function (d) { var i = 0; d.calistir(); while (!d.ses().length && i++ < 40) d.bekle(1); var k = Math.round(d.poz().right_arm.R[0]); d.olsun(d.ses().length === 1, "Ses " + d.ses().length + " kez çaldı."); d.olsun(k > -45, "Ses çaldığında kol " + k + " derecedeydi: kılıç daha inmemiş. Etki 15. tickte olmalı."); });
dene("Hazırlıkta kaçan kurtuluyor", function (d) { d.calistir(); d.bekle(8); var z = zom(d)[0]; z._.x = 14; z._.z = 14; d.bekle(12); d.olsun(z._.can === 20, "Zombi hazırlıkta uzaklaştı ama yine hasar aldı."); });
```

```yanlis
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { pozVer(p, POZ.hazir, 10); },
    vur: function (c, p) { pozVer(p, POZ.inik, 3); etki(c, p); },
    toparlan: function (c, p) { pozVer(p, POZ.duz, 12); }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { pozVer(p, POZ.hazir, 10); etki(c, p); },
    vur: function (c, p) { pozVer(p, POZ.inik, 3); etki(c, p); },
    toparlan: function (c, p) { pozVer(p, POZ.duz, 12); }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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

## Hazırlık neden var?
Biri "hazırlığı kaldıralım, yetenek tuşa basınca hemen vursun" dedi. Neden kabul etmezsin?

```secenek
- [x] Rakip görüp kaçabilsin, vuruş da ağır hissettirsin. :: Doğru. Görülmeyen vuruştan kaçılmaz, haksız gelir. Bekleme aynı zamanda vuruşa ağırlık katar.
- [ ] Sunucu hasarı hesaplamaya vakit bulsun. :: Hesap bir tickten kısa sürer. Hazırlık oyuncu içindir, sunucu için değil.
- [ ] Animasyon 12 tickten kısa olamaz. :: Olabilir, 3 ticklik geçiş de çalıştı. Uzunluk bir oyun kararıdır.
```

## Ekranı sars
ortam: {"dunya": "meydan", "elde": "iron_sword", "taze": true}
bravo: Ekran sarsıldı ve baktığın yer değişmedi. Oyuncu o sırada başını çevirse bile bakışı elinden alınmıyor.

Vuruşun gücünü en ucuza anlatan şey sarsıntıdır: bakışı birkaç tick boyunca azıcık oynatırsın.

Her tickte o anki bakışa küçük bir **sapma** eklenir. Sapmaların toplamı 0 değilse bakış her vuruşta kayar. Çalıştır, göreceksin: kamera yere bakıp kalıyor.

**Tuzak:** "baştaki bakışı saklar, sonunda geri yazarım" deme. Oyuncu o sırada başını çevirdiyse onu geri çekersin.

```gorev
`SARSINTI` listesini düzelt: en az dört sapma olsun, bakış başladığı yerin hem altına hem üstüne geçsin, toplamı 0 etsin, hiçbiri 5 dereceyi geçmesin.
```

```baslangic
var SARSINTI = [4, 4, 4, 4, 4];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function main(c)
{
    sarsinti(c, c.getSubject().getName());
}
```

```cozum
var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function main(c)
{
    sarsinti(c, c.getSubject().getName());
}
```

```baska
var SARSINTI = [2, -4, 4, -4, 3, -1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function main(c)
{
    sarsinti(c, c.getSubject().getName());
}
```

```ipucu
Örnek bir başlangıç: 3, sonra -5, sonra 4... Son sapmayı toplam 0 olacak şekilde seç.
```

```denetim
function izle(d, n) { var l = [], i; for (i = 0; i < n; i++) { l.push(d.ben.pitch); d.bekle(1); } l.push(d.ben.pitch); return l; }
dene("Ekran sarsılıyor", function (d) { d.calistir(); var l = izle(d, 12), a = Math.max.apply(null, l), b = Math.min.apply(null, l); d.olsun(a - b >= 2, "Bakış en çok " + (a - b).toFixed(1) + " derece oynadı, sarsıntı belli olmuyor."); d.olsun(a > 0.5 && b < -0.5, "Bakış hep aynı yana gitti. Bir artı, bir eksi yaz; ikincisi ilkinden büyük olsun ki bakış öbür yana da geçsin (3, sonra -5 gibi)."); });
dene("Bakış yerine dönüyor", function (d) { d.calistir(); d.bekle(15); d.olsun(Math.abs(d.ben.pitch) < 0.1, "Sarsıntı bitti, bakış " + d.ben.pitch.toFixed(1) + " derece kaymış. Sapmaların toplamı 0 olmalı."); });
dene("Ölçülü", function (d) { d.calistir(); var l = izle(d, 12), n = 0; l.forEach(function (x, i) { if (i) n = Math.max(n, Math.abs(x - l[i - 1])); }); d.olsun(n <= 5.01, "Bir tickte " + n.toFixed(1) + " derecelik sıçrama var, mide bulandırır. En çok 5 olsun."); });
dene("Oyuncu o sırada dönebiliyor", function (d) { d.calistir(); d.bekle(2); d.ben.yaw += 35; d.bekle(15); d.olsun(Math.abs(d.ben.yaw - 35) < 1, "Oyuncu sarsıntı sürerken 35 derece döndü, sonunda " + Math.round(d.ben.yaw) + " dereceye bakıyor."); });
dene("Birkaç kez sallanıyor", function (d) { d.calistir(); var l = izle(d, 12), n = l.filter(function (x, i) { return i && Math.abs(x - l[i - 1]) > 0.01; }).length; d.olsun(n >= 4, "Bakış yalnız " + n + " kez oynadı. Listeye en az dört sapma yaz, 0 sapma sayılmaz."); });
```

```yanlis
var SARSINTI = [3, -5, 4, -3, 2];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);
            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function main(c)
{
    sarsinti(c, c.getSubject().getName());
}
```

```yanlis
var SARSINTI = [3, -2, 2, -1, 0];

function main(c)
{
    var p = c.getSubject();
    var y = p.getRotations();

    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            p.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}
```

## Yer sarsma
ortam: {"dunya": "meydan", "elde": "iron_sword", "gorus": 1, "yandan": true, "taze": true, "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hasarSayisi": true, "varliklar": [["zombie", 0.5, 3.4, {"yaw": 180}], ["zombie", 2.4, 2.6, {"yaw": 140}], ["zombie", -1.5, 2.8, {"yaw": 220}]]}
bravo: Üç bölüm, tek tablo. Oyuncu ağırlaştı, vurdu, bedelini ödedi ve eski haline döndü.

Parçalar hazır, birleştirme sende. İki yeni iş var.

**Yavaşlatma.** Hıza bir ek yazarsın, sonra o eki silersin. Olağan yürüyüş 0.1'dir:

```javascript
p.setModifier("generic.movementSpeed", -0.07);   // 0.03 kalır
p.removeModifier("generic.movementSpeed");       // ek silinir
```

**Kilit.** Yetenek sürerken yeniden başlarsa iki tablo birden oynar. `yetenek` state'i varsa `main` başlatmaz. Toparlanma o state'i siler.

```gorev
Dört işi yaz:

- `hazirlan`: yavaşlat (`generic.movementSpeed` ekini `-0.07` yap), `POZ.hazir` 10 tick
- `vur`: `POZ.inik` 3 tick
- `degdi`: `etki(c, p)` ve `sarsinti(c, p.getName())`
- `toparlan`: `POZ.duz` 12 tick, hızı geri ver (eki sil), `yetenek` state'ini sil
```

```baslangic
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
    },
    vur: function (c, p)
    {
    },
    degdi: function (c, p)
    {
    },
    toparlan: function (c, p)
    {
    }
};

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.has("yetenek")) return;

    st.setNumber("yetenek", 1);
    oynat(c, p);
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        p.setModifier("generic.movementSpeed", -0.07);
        pozVer(p, POZ.hazir, 10);
    },
    vur: function (c, p)
    {
        pozVer(p, POZ.inik, 3);
    },
    degdi: function (c, p)
    {
        etki(c, p);
        sarsinti(c, p.getName());
    },
    toparlan: function (c, p)
    {
        pozVer(p, POZ.duz, 12);
        p.removeModifier("generic.movementSpeed");
        p.getStates().reset("yetenek");
    }
};

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.has("yetenek")) return;

    st.setNumber("yetenek", 1);
    oynat(c, p);
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
`hazirlan` içinde iki satır var: `p.setModifier("generic.movementSpeed", -0.07);` ve `pozVer(p, POZ.hazir, 10);`
```

```ipucu
`toparlan` aldıklarını geri verir: poz, hız ve `p.getStates().reset("yetenek");`
```

```denetim
function yarali(d) { return d.ortam.varliklar.filter(function (v) { return v._.tur === "zombie" && v._.can < 20; }).length; }
dene("Sürerken yavaş, bitince hızlı", function (d) { d.calistir(); d.bekle(5); d.olsun(d.hiz() < 0.05, "Hazırlıkta yürüyüş hızı " + d.hiz().toFixed(2) + ", 0.03 olmalıydı."); d.bekle(17); d.olsun(d.hiz() < 0.05, "Vuruştan hemen sonra hız geri gelmiş: " + d.hiz().toFixed(2)); d.bekle(15); d.olsun(Math.abs(d.hiz() - 0.1) < 0.001, "Yetenek bitti, hız " + d.hiz().toFixed(2) + " kaldı. Eki sil."); });
dene("Etki ve sarsıntı değdiği anda", function (d) { d.calistir(); d.bekle(13); d.olsun(!yarali(d) && !d.ben.pitch, "Kılıç yere değmeden etki ya da sarsıntı başladı."); var i, n = 0; for (i = 0; i < 10; i++) { d.bekle(1); n = Math.max(n, Math.abs(d.ben.pitch)); } d.olsun(yarali(d) === 3, "Vuruş oldu, 3 zombiden " + yarali(d) + " tanesi hasar aldı."); d.olsun(n > 1, "Vuruşta ekran sarsılmadı."); });
dene("Pozlar yerinde", function (d) { d.calistir(); d.bekle(11); d.olsun(d.poz().right_arm.R[0] <= -160, "Hazırlıkta kılıç kalkmadı."); d.bekle(6); d.olsun(d.poz().right_arm.R[0] >= -45, "Vuruşta kılıç inmedi."); d.bekle(30); d.olsun(Math.abs(d.poz().right_arm.R[0]) < 2, "Sonunda kol yerine dönmedi."); });
dene("Üst üste basılınca bir kez", function (d) { d.calistir(); d.bekle(4); d.calistir(); d.bekle(4); d.calistir(); d.bekle(40); d.olsun(d.ses().length === 1, "Üç kez basıldı, vuruş sesi " + d.ses().length + " kez çaldı."); d.calistir(); d.bekle(40); d.olsun(d.ses().length === 2, "Yetenek bitti, yeniden basıldı ama çalışmadı. Toparlanma kilidi silmeli."); });
```

```yanlis
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { p.setModifier("generic.movementSpeed", -0.07); pozVer(p, POZ.hazir, 10); },
    vur: function (c, p) { pozVer(p, POZ.inik, 3); },
    degdi: function (c, p) { etki(c, p); sarsinti(c, p.getName()); p.removeModifier("generic.movementSpeed"); },
    toparlan: function (c, p) { pozVer(p, POZ.duz, 12); }
};

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.has("yetenek")) return;

    st.setNumber("yetenek", 1);
    oynat(c, p);
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { p.setModifier("generic.movementSpeed", -0.07); pozVer(p, POZ.hazir, 10); etki(c, p); },
    vur: function (c, p) { pozVer(p, POZ.inik, 3); },
    degdi: function (c, p) { sarsinti(c, p.getName()); },
    toparlan: function (c, p) { pozVer(p, POZ.duz, 12); p.removeModifier("generic.movementSpeed"); p.getStates().reset("yetenek"); }
};

function main(c)
{
    oynat(c, c.getSubject());
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

function oynat(c, p)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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

## Zor hali: hazırlıkta bozulsun
ortam: {"dunya": "meydan", "elde": "iron_sword", "gorus": 1, "yandan": true, "taze": true, "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/muhafiz.png\"}", "hasarSayisi": true, "varliklar": [["zombie", 0.5, 3.4, {"yaw": 180}], ["zombie", 2.4, 2.6, {"yaw": 140}], ["zombie", -1.5, 2.8, {"yaw": 220}]], "kontrol": ["hasarAl"]}
bravo: Hazırlıkta vurulan yetenek söndü, vuruştan sonraki hasar onu bozamadı. Eski tablonun satırları da yenisine karışmıyor.

Rakip seni hazırlıkta vurursa yetenek bozulsun. `vuruldu(c)` fonksiyonu oyuncu hasar alınca çalışıyor.

Zorluk şurada: tablonun satırları çoktan sıraya girdi, sıradan silinemez. O yüzden her satır çalışmadan önce "hâlâ geçerli miyim?" diye sorar. Cevap bir **jetondur**: yetenek başlarken bir sayı alır, sayı değişmişse satır susar.

`yetenek` state'inin değeri bölümü söyler: 1 hazırlık, 2 kılıç inmeye başladı.

```gorev
- `oynat`: satır ancak oyuncunun `jeton` state'i kendi jetonuna eşitse çalışsın.
- `vur`: `yetenek` state'ini 2 yap.
- `vuruldu`: `yetenek` 1 ise jetonu 1 artır, `birak(p)` çağır. Değilse hiçbir şey yapma.
```

```baslangic
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        p.setModifier("generic.movementSpeed", -0.07);
        pozVer(p, POZ.hazir, 10);
    },
    vur: function (c, p)
    {
        pozVer(p, POZ.inik, 3);
    },
    degdi: function (c, p)
    {
        etki(c, p);
        sarsinti(c, p.getName());
    },
    toparlan: function (c, p)
    {
        birak(p);
    }
};

function birak(p)
{
    pozVer(p, POZ.duz, 12);
    p.removeModifier("generic.movementSpeed");
    p.getStates().reset("yetenek");
}

function oynat(c, p, jeton)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (o) ISLER[satir.is](c2, o);
        });
    });
}

function vuruldu(c)
{
    var p = c.getSubject();
    var st = p.getStates();
}

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.has("yetenek")) return;

    st.setNumber("yetenek", 1);
    st.add("jeton", 1);
    oynat(c, p, st.getNumber("jeton"));
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p)
    {
        p.setModifier("generic.movementSpeed", -0.07);
        pozVer(p, POZ.hazir, 10);
    },
    vur: function (c, p)
    {
        p.getStates().setNumber("yetenek", 2);
        pozVer(p, POZ.inik, 3);
    },
    degdi: function (c, p)
    {
        etki(c, p);
        sarsinti(c, p.getName());
    },
    toparlan: function (c, p)
    {
        birak(p);
    }
};

function birak(p)
{
    pozVer(p, POZ.duz, 12);
    p.removeModifier("generic.movementSpeed");
    p.getStates().reset("yetenek");
}

function oynat(c, p, jeton)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o || o.getStates().getNumber("jeton") !== jeton) return;

            ISLER[satir.is](c2, o);
        });
    });
}

function vuruldu(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.getNumber("yetenek") !== 1) return;

    st.add("jeton", 1);
    birak(p);
}

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.has("yetenek")) return;

    st.setNumber("yetenek", 1);
    st.add("jeton", 1);
    oynat(c, p, st.getNumber("jeton"));
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
Satırın sorusu: `if (!o || o.getStates().getNumber("jeton") !== jeton) return;`
```

```ipucu
`vuruldu` önce bölüme bakar: `if (st.getNumber("yetenek") !== 1) return;`. Sonra `st.add("jeton", 1);` ve `birak(p);`
```

```denetim
function yarali(d) { return d.ortam.varliklar.filter(function (v) { return v._.tur === "zombie" && v._.can < 20; }).length; }
dene("Hazırlıkta vurulunca etki yok", function (d) { d.calistir(); d.bekle(6); d.hasarAl(2); d.bekle(30); d.olsun(!yarali(d), "Oyuncu hazırlıkta hasar aldı ama vuruş yine oldu: " + yarali(d) + " zombi yaralı."); });
dene("Hız ve poz hemen geri geliyor", function (d) { d.calistir(); d.bekle(6); d.hasarAl(2); d.bekle(1); d.olsun(Math.abs(d.hiz() - 0.1) < 0.001, "Yetenek bozuldu, hız " + d.hiz().toFixed(2) + " kaldı."); d.bekle(13); d.olsun(Math.abs(d.poz().right_arm.R[0]) < 2, "Yetenek bozuldu, kol hâlâ " + Math.round(d.poz().right_arm.R[0]) + " derecede."); });
dene("Vuruş başladıysa bozulmuyor", function (d) { d.calistir(); d.bekle(14); d.hasarAl(2); d.bekle(4); d.olsun(yarali(d) === 3, "Kılıç inmeye başlamıştı, gelen hasar yeteneği bozdu."); d.bekle(20); d.olsun(Math.abs(d.hiz() - 0.1) < 0.001, "Yetenek bitti, hız " + d.hiz().toFixed(2) + " kaldı."); });
dene("Yeni yetenek eskisine karışmıyor", function (d) { d.calistir(); d.bekle(6); d.hasarAl(2); d.bekle(1); d.calistir(); d.bekle(11); d.olsun(!yarali(d), "Bozulan yeteneğin vuruşu, yeni başlayanın hazırlığında geldi. Satırlar jetona bakmalı."); d.bekle(8); d.olsun(yarali(d) === 3, "İkinci deneme vurmadı."); d.olsun(d.ses().length === 1, "Vuruş sesi " + d.ses().length + " kez çaldı."); });
```

```yanlis
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { p.setModifier("generic.movementSpeed", -0.07); pozVer(p, POZ.hazir, 10); },
    vur: function (c, p) { p.getStates().setNumber("yetenek", 2); pozVer(p, POZ.inik, 3); },
    degdi: function (c, p) { etki(c, p); sarsinti(c, p.getName()); },
    toparlan: function (c, p) { birak(p); }
};

function birak(p)
{
    pozVer(p, POZ.duz, 12);
    p.removeModifier("generic.movementSpeed");
    p.getStates().reset("yetenek");
}

function oynat(c, p, jeton)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o || !o.getStates().has("yetenek")) return;

            ISLER[satir.is](c2, o);
        });
    });
}

function vuruldu(c)
{
    var p = c.getSubject();

    if (p.getStates().getNumber("yetenek") === 1) birak(p);
}

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.has("yetenek")) return;

    st.setNumber("yetenek", 1);
    oynat(c, p, 0);
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
var CIZELGE = [
    { t: 0, is: "hazirlan" },
    { t: 12, is: "vur" },
    { t: 15, is: "degdi" },
    { t: 30, is: "toparlan" }
];

var ISLER = {
    hazirlan: function (c, p) { p.setModifier("generic.movementSpeed", -0.07); pozVer(p, POZ.hazir, 10); },
    vur: function (c, p) { pozVer(p, POZ.inik, 3); },
    degdi: function (c, p) { etki(c, p); sarsinti(c, p.getName()); },
    toparlan: function (c, p) { birak(p); }
};

function birak(p)
{
    pozVer(p, POZ.duz, 12);
    p.removeModifier("generic.movementSpeed");
    p.getStates().reset("yetenek");
}

function oynat(c, p, jeton)
{
    var ad = p.getName();

    CIZELGE.forEach(function (satir)
    {
        c.scheduleScript(satir.t, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o || o.getStates().getNumber("jeton") !== jeton) return;

            ISLER[satir.is](c2, o);
        });
    });
}

function vuruldu(c)
{
    c.getSubject().getStates().add("jeton", 1);
    birak(c.getSubject());
}

function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    if (st.has("yetenek")) return;

    st.setNumber("yetenek", 1);
    st.add("jeton", 1);
    oynat(c, p, st.getNumber("jeton"));
}

// ---- Buradan aşağısı hazır ----

function etki(c, p)
{
    var k = p.getPosition();
    var dunya = c.getWorld();
    var yakin = dunya.getEntities(k.x, k.y, k.z, 4);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);
    }

    dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);
    dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);
}

var SARSINTI = [3, -5, 4, -3, 1];

function sarsinti(c, ad)
{
    SARSINTI.forEach(function (sapma, i)
    {
        c.scheduleScript(i + 1, function (c2)
        {
            var o = c2.getServer().getPlayer(ad);

            if (!o) return;

            var y = o.getRotations();

            o.setRotations(y.x + sapma, y.y, y.z);
        });
    });
}

var POZ = {
    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },
    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },
    duz: {}
};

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
Son adımdaki script oyunda da aynı parçalardan oluşur: bir tuş, bir hasar tetikleyicisi ve bir giriş tetikleyicisi.

```liste
- Görünüşünü hazırla :: `pozVer` yalnız Blockbuster modelinde işler. Yeteneği kullanacak oyuncu `blockbuster.fred` gibi bir model giymiş olmalı.
- Tuşa bağla :: Önceki dersteki gibi bir tuşa `main` fonksiyonunu ver. Yetenek o tuşla başlasın.
- Hasarı bağla :: **Varlık: hasar aldı** tetikleyicisine aynı scripti ekle, fonksiyon olarak `vuruldu` yaz.
- Yarıda çıkanı düşün :: Hız eki oyuncunun kaydında kalır: yeteneğin ortasında çıkan, girince hâlâ yavaştır. **Oyuncu: giriş yaptı** tetikleyicisinde `birak(p)` çağır.
- Sarsıntıyı ayara bağla :: Bazı oyuncuların midesi bulanır. Bir state ile kapatılabilsin.
- Karşıdan izle :: İkinci bir hesapla karşıdan bak: hazırlığı görüp kaçabiliyor musun? Kaçamıyorsan 12'yi büyüt.
```

## Son
Bir yetenek üç soruya cevap verir: ne geldiğini nasıl anlıyorum, tam ne zaman vuruyor, vuran ne ödüyor? Tablon bu üç cevabı yan yana gösteriyor.

Şimdi elinde bir yetenek var. Beş tane olunca kilit, bekleme ve enerji kodunu beş kez yazmak istemezsin. Sonraki derste hepsini tek bir çerçevede toplayacaksın.

Daha fazlası: [zaman çizelgesi](teknikler/zaman-cizelgesi.md), [ekran sarsıntısı](teknikler/ekran-sarsintisi.md), [iptal jetonu](teknikler/iptal-jetonu.md)
