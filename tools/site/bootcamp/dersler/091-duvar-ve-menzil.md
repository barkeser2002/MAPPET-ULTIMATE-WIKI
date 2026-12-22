# Duvar, menzil ve hasar azalması
slug: duvar-ve-menzil
seviye: zor
bolum: Yetenek sistemi
sure: 15
simge: tnt
ozet: Top duvarda patlasın. Yakındaki çok, uzaktaki az hasar alsın, duvarın arkasındaki hiç almasın.
hedef: Mermiyi duvarda durduracak, uzaklıkla azalan alan hasarı verecek ve duvar arkasını koruyacaksın.

Havuza taş at. Düştüğü yerde dalga büyüktür, kenara varınca kıpırtı kalır. Havuzun ortasında bir duvar varsa öte yanına hiç geçmez.

İyi bir patlama da böyledir: yakına çok, uzağa az, duvarın arkasına hiç.

## Duvar mı, ot mu?
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "bloklar": [["grass", 0, 64, 6], ["tallgrass", 0, 65, 6], ["stonebrick", -3, 64, 12], ["stonebrick", -3, 65, 12], ["stonebrick", -3, 66, 12], ["stonebrick", -2, 64, 12], ["stonebrick", -2, 65, 12], ["stonebrick", -2, 66, 12], ["stonebrick", -1, 64, 12], ["stonebrick", -1, 65, 12], ["stonebrick", -1, 66, 12], ["stonebrick", 0, 64, 12], ["stonebrick", 0, 65, 12], ["stonebrick", 0, 66, 12], ["stonebrick", 1, 64, 12], ["stonebrick", 1, 65, 12], ["stonebrick", 1, 66, 12], ["stonebrick", 2, 64, 12], ["stonebrick", 2, 65, 12], ["stonebrick", 2, 66, 12], ["stonebrick", 3, 64, 12], ["stonebrick", 3, 65, 12], ["stonebrick", 3, 66, 12]]}
bravo: Top otun içinden geçti, taş duvarda durdu. Çimen, çiçek, meşale ve su artık yolunu kesmiyor.

Top her adımda girdiği bloğu soruyor. Şu anki soru `!isAir()`, yani "hava değil mi?" **Çalıştır**: top daha yoldaki ot öbeğinde duruyor. Ot da hava değildir.

Doğru soru "içinden geçilir mi?" sorusudur. Bunun adı `hasCollision`. Otta, çiçekte, meşalede, suda `false`, taşta, camda, kapıda `true` verir. Dört şey ister: dünya ve üç koordinat.

Mappet'te hazır bir `rayTraceBlock` da var. Mermi için güvenme: ışın otta durur, bakan ile hedef aynı blokta kalırsa sonuç boş gelir. Adım adım bakmak daha sağlamdır.

```gorev
`duvarMi` konumu `Math.floor` ile bloğa çevirsin ve o blokta çarpışma varsa `true` versin.
```

```baslangic
function duvarMi(c, x, y, z)
{
    return !c.getWorld().getBlock(x, y, z).isAir();
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z))
    {
        c.send("§cDuvar: §7z " + Math.floor(m.z));

        return efekt(c, once);
    }

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```adimlar
1. Dünyayı kutuya al: `var w = c.getWorld(),`
2. Üç koordinatı da aşağı yuvarla: `bx = Math.floor(x),`, `by`, `bz`.
3. Bloğu al ve sor: `return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);`
4. **Çalıştır**. Ot geçilmeli, sohbette `Duvar: z 12` yazmalı.
```

```cozum
function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z))
    {
        c.send("§cDuvar: §7z " + Math.floor(m.z));

        return efekt(c, once);
    }

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
function duvarMi(c, x, y, z)
{
    var w = c.getWorld();

    return w.getBlock(x, y, z).hasCollision(w, x, y, z);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z))
    {
        c.send("§cDuvar: §7z " + Math.floor(m.z));

        return efekt(c, once);
    }

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return !w.getBlock(bx, by, bz).isAir();
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z))
    {
        c.send("§cDuvar: §7z " + Math.floor(m.z));

        return efekt(c, once);
    }

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```ipucu
Yuvarlamadan verirsen Java küsuratı atar: -1.5 olur -1, oysa o nokta -2 numaralı bloktadır. Eksi koordinatlarda komşu bloğa bakarsın. `Math.floor` hep doğru bloğu verir.
```

```ipucu
`hasCollision(w, bx, by, bz)`: dünya da istenir, çünkü çit ve kapı gibi blokların şekli yanındakilere bağlıdır.
```

```denetim
function duvar(x1, x2) { var l = []; for (var x = x1; x <= x2; x++) for (var y = 64; y < 67; y++) l.push(["stonebrick", x, y, 12]); return l; }
function at(d) { d.calistir(); d.bekle(30); }
dene("Duvarda duruyor", function (d) { at(d); d.olsun(d.gordu("duvar: z 12"), "Taş duvar z 12'de ama \"" + (d.sonMesaj() || "hiçbir şey") + "\" yazdı."); }, { bloklar: duvar(-3, 3) });
dene("Ot yolunu kesmiyor", function (d) { at(d); d.olsun(d.gordu("duvar: z 12"), "Yolda ot, arkasında duvar var. Top otun içinden geçmeliydi. Yazan: \"" + (d.sonMesaj() || "hiçbir şey") + "\""); }, { bloklar: [["grass", 0, 64, 6], ["tallgrass", 0, 65, 6]].concat(duvar(-3, 3)) });
dene("Eksi koordinatta doğru blok", function (d) { d.ben.x = -1.5; at(d); d.olsun(d.gordu("duvar: z 12"), "x -1.5 noktası -2 numaralı bloktadır ve orada duvar var. Top görmeden geçti: Math.floor kullan."); }, { bloklar: duvar(-4, -2) });
dene("Üç eksende de yuvarlıyor", function (d) { var w = { getWorld: function () { return d.ortam.dunya; } }; d.olsun(d.fonk("duvarMi", w, -4.5, 65.9, -6.5) === true, "(-4.5, 65.9, -6.5) noktası (-5, 65, -7) numaralı bloktadır ve orası taş. x, y ve z'nin üçünü de Math.floor ile çevir."); d.olsun(d.fonk("duvarMi", w, -3.5, 65.9, -6.5) === false, "(-3.5, 65.9, -6.5) noktası boş ama duvar sayıldı."); }, { bloklar: [["stonebrick", -5, 65, -7]] });
```

## Yakına çok, uzağa az
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "bloklar": [["stonebrick", -3, 64, 12], ["stonebrick", -3, 65, 12], ["stonebrick", -3, 66, 12], ["stonebrick", -2, 64, 12], ["stonebrick", -2, 65, 12], ["stonebrick", -2, 66, 12], ["stonebrick", -1, 64, 12], ["stonebrick", -1, 65, 12], ["stonebrick", -1, 66, 12], ["stonebrick", 0, 64, 12], ["stonebrick", 0, 65, 12], ["stonebrick", 0, 66, 12], ["stonebrick", 1, 64, 12], ["stonebrick", 1, 65, 12], ["stonebrick", 1, 66, 12], ["stonebrick", 2, 64, 12], ["stonebrick", 2, 65, 12], ["stonebrick", 2, 66, 12], ["stonebrick", 3, 64, 12], ["stonebrick", 3, 65, 12], ["stonebrick", 3, 66, 12]], "varliklar": [["zombie", 1.7, 11, {"yaw": 180}], ["zombie", -2.6, 10.4, {"yaw": 180}]]}
bravo: Duvarın dibindeki zombi ağır yaralı, kenardaki hafif atlattı.

Top duvarda patlıyor ve 4 blok yarıçaptaki herkese 16 hasar veriyor. Merkezdeki de kenardaki de aynı. Bu patlama değil, zil gibi: duyan herkese eşit.

Uzaklığın yarıçapa oranını bul ve 1'den çıkar. Merkezde pay 1, yarı yolda 0.5, kenarda 0 olur. Sıfıra yakın hasar oyuncuya "vurdum ama işlemedi" gibi gelir. Bu yüzden bir alt sınır koy: en az dörtte bir.

Patlama noktasına da dikkat: `ilerle` duvarın **içindeki** değil, bir önceki noktayı (`once`) veriyor. Top duvarın önünde patlıyor.

```gorev
`patla` hasarı uzaklığa göre versin: `hasar` × (1 - uzaklık / yarıçap), ama en az 0.25 pay. Uzaklığı hazır `uzaklik(m, v.getPosition())` hesaplar.
```

```baslangic
function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        v.damageAs(atan, hasar);
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```adimlar
1. Döngünün içinde payı hesapla: `var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;`
2. Alt sınırı uygula: `Math.max(0.25, pay)`
3. `v.damageAs(atan, hasar * Math.max(0.25, pay));`
4. **Çalıştır** ve zombilerin üstündeki iki sayıyı karşılaştır.
```

```cozum
function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        var pay = uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * pay);
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.min(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```ipucu
`Math.max(0.25, pay)` ikisinden büyüğünü verir, yani pay 0.25'in altına inmez. `Math.min` tersini yapar ve herkese en çok dörtte bir gider.
```

```denetim
function duvar() { var l = []; for (var x = -3; x <= 3; x++) for (var y = 64; y < 67; y++) l.push(["stonebrick", x, y, 12]); return l; }
function Z(l) { return { gercekHasar: true, bloklar: duvar(), varliklar: l.map(function (k) { return ["villager", k[0], k[1], { can: 100 }]; }) }; }
function giden(d) { d.calistir(); d.bekle(14); return d.ortam.varliklar.map(function (v) { return 100 - v._.can; }); }
dene("Yakındaki daha çok hasar alıyor", function (d) { var g = giden(d); d.olsun(g[0] > g[1] + 3, "Yakındaki " + g[0].toFixed(1) + ", uzaktaki " + g[1].toFixed(1) + " hasar aldı. Yakındaki belirgin biçimde fazla almalı."); }, Z([[1.7, 11], [-2.4, 10.4]]));
dene("Pay uzaklıkla azalıyor", function (d) { var g = giden(d); d.olsun(Math.abs(g[0] - 7.7) < 0.8, "2 blok uzaktakine 16 hasarın yarısı, yaklaşık 8 gitmeli. Giden: " + g[0].toFixed(1)); }, Z([[2.5, 11.5]]));
dene("En uzaktaki de dörtte bir alıyor", function (d) { var g = giden(d); d.olsun(Math.abs(g[0] - 4) < 0.1, "Kenardaki 16'nın dörtte birini, 4 almalı. Giden: " + g[0].toFixed(1)); }, Z([[4.3, 11.5]]));
```

## Payı hesapla
Yarıçap 4 blok. Bir zombi patlamadan 3 blok uzakta duruyor. Hasarın ne kadarını alır?

```secenek
- [ ] Dörtte üçünü. :: Bu, uzaklığın oranı: 3 / 4. Uzaklaştıkça artan bir hasar istemiyoruz.
- [x] Dörtte birini. :: Doğru: 1 - 3/4 = 1/4. Hasar 16 ise 4 can gider.
- [ ] Hiç almaz, kenara yakın. :: Yarıçapın içinde. Tam kenarda bile alt sınır olan dörtte biri alırdı.
```

## Duvarın arkası
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "bloklar": [["glass", -3, 64, 12], ["glass", -3, 65, 12], ["glass", -3, 66, 12], ["glass", -2, 64, 12], ["glass", -2, 65, 12], ["glass", -2, 66, 12], ["glass", -1, 64, 12], ["glass", -1, 65, 12], ["glass", -1, 66, 12], ["glass", 0, 64, 12], ["glass", 0, 65, 12], ["glass", 0, 66, 12], ["glass", 1, 64, 12], ["glass", 1, 65, 12], ["glass", 1, 66, 12], ["glass", 2, 64, 12], ["glass", 2, 65, 12], ["glass", 2, 66, 12], ["glass", 3, 64, 12], ["glass", 3, 65, 12], ["glass", 3, 66, 12]], "varliklar": [["zombie", 1.7, 11, {"yaw": 180}], ["zombie", 1, 13.6, {"yaw": 180}]]}
bravo: Camın önündeki yandı, arkasındaki kılını kıpırdatmadı. Duvar artık gerçekten siper.

Duvar bu kez camdan, arkasını görebil diye. **Çalıştır**: camın arkasındaki zombi de hasar alıyor. `getEntities` yalnızca uzaklığa bakar, arada ne olduğunu bilmez.

Araya bakmak için aynı yolu kullan: patlama noktasından hedefe doğru küçük adımlarla yürü ve her noktada `duvarMi` diye sor. Tek bir duvar bile varsa hedef korunur.

```gorev
`acikMi(c, m, k)` fonksiyonunu yaz: `m` noktasından `k` konumundaki varlığın gövdesine (`k.y + 1`) giden yolda duvar varsa `false`, yoksa `true` versin. Yola çeyrek blokta bir bak (adım sayısı: uzaklık * 4), yoksa köşeleri atlarsın.
```

```baslangic
function acikMi(c, m, k)
{
    return true;
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```adimlar
1. Yolu çeyrek blokluk adımlara böl: `var adim = Math.ceil(uzaklik(m, k) * 4);`
2. Döngü kur: `for (var i = 1; i < adim; i++)`, içinde oranı bul: `var o = i / adim;`
3. Oradaki nokta: `m.x + (k.x - m.x) * o`. `y` için hedef `k.y + 1`, `z` için `k.z`.
4. `duvarMi` o noktada `true` derse `return false;`
5. Döngü bittiyse yol açıktır: `return true;`
```

```cozum
function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        if (duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o)) return false;
    }

    return true;
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        return !duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o);
    }

    return true;
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        if (duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y - 1 - m.y) * o, m.z + (k.z - m.z) * o)) return false;
    }

    return true;
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);
    if (m.yol < 24) c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```ipucu
Oran 0 iken patlama noktasındasın, 1 iken hedeftesin. Aradaki her nokta: başlangıç + fark × oran.
```

```ipucu
`return true;` döngünün **dışında** durmalı. İçeride "bu noktada duvar yok" deyip dönersen yolun gerisine hiç bakmazsın.
```

```denetim
function duvar() { var l = []; for (var x = -3; x <= 3; x++) for (var y = 64; y < 67; y++) l.push(["glass", x, y, 12]); return l; }
function giden(d) { d.calistir(); d.bekle(14); return d.ortam.varliklar.map(function (v) { return 100 - v._.can; }); }
dene("Duvarın arkası korunuyor", function (d) { var g = giden(d); d.olsun(g[1] === 0, "Camın arkasındaki " + g[1].toFixed(1) + " hasar aldı, 0 olmalı."); d.olsun(g[0] > 0, "Camın önündeki hasar almadı."); }, { gercekHasar: true, bloklar: duvar(), varliklar: [["villager", 1.7, 11, { can: 100 }], ["villager", 1, 13.6, { can: 100 }]] });
dene("Açıktakiler hasar alıyor", function (d) { var g = giden(d); d.olsun(g.every(function (n) { return n > 0; }), "Önünde engel olmayan birine hasar gitmedi. Giden hasarlar: " + g.map(function (n) { return n.toFixed(1); }).join(", ")); }, { gercekHasar: true, bloklar: duvar(), varliklar: [["villager", 2.5, 11, { can: 100 }], ["villager", -2.2, 10, { can: 100 }], ["villager", 0.5, 8.6, { can: 100 }]] });
dene("Tek direk yalnız kendi arkasını koruyor", function (d) {
  var w = { getWorld: function () { return d.ortam.dunya; } }, m = { x: 0.5, y: 65.6, z: 0.5 }, a = function (x, y, z, n) { return d.fonk("acikMi", w, n || m, { x: x, y: y, z: z }); };
  d.olsun(a(6.5, 64, 6.5) === false, "Direk, patlama ile köylünün tam ortasında ama yol açık sayıldı.");
  d.olsun(a(6.5, 64, 0.5) === true && a(0.5, 64, 6.5) === true, "Direk yolun üstünde değil ama yol kapalı sayıldı. Ara noktanın x'i de z'si de m'den k'ye doğru birlikte ilerlemeli.");
  d.olsun(a(9.5, 64, 9.5, { x: 5.5, y: 65.6, z: 5.5 }) === true, "Direk patlamanın öteki yanında kaldı ama yol kapalı sayıldı. Hesaba m'den başla: m.x + (k.x - m.x) * oran");
  d.olsun(a(0.5, 64, 3.5, { x: 6.5, y: 65.6, z: 3.5 }) === false, "Direk tam arada ama yol açık sayıldı. Hesaba m'den başla: m.x + (k.x - m.x) * oran");
  d.olsun(a(0.5, 68, -6.5, { x: 0.5, y: 64.2, z: 0.5 }) === true, "Köylü yukarıda, aradaki alçak taşın üstünden görünüyor ama yol kapalı sayıldı. Ara noktanın y'si de m.y'den k.y + 1'e çıkmalı.");
  d.olsun(a(10.5, 68, -6.5, { x: 10.5, y: 64.2, z: 0.5 }) === false, "Patlamanın hemen önünde taş var ama yol açık sayıldı. Ara noktanın y'si m.y'den başlamalı: m.y + (k.y + 1 - m.y) * oran");
  d.olsun(a(0.5, 64, -4.5) === true, "Alçak taşın arkasındaki köylünün gövdesi açıkta ama yol kapalı sayıldı. Ayağına değil gövdesine bak: k.y + 1");
}, { bloklar: [["stonebrick", 3, 64, 3], ["stonebrick", 3, 65, 3], ["stonebrick", 3, 66, 3], ["stonebrick", 0, 64, -3], ["stonebrick", 10, 64, -1]] });
dene("Köşeyi de görüyor", function (d) {
  var w = { getWorld: function () { return d.ortam.dunya; } };
  d.olsun(d.fonk("acikMi", w, { x: 0.5, y: 65.6, z: 0.5 }, { x: 8.2, y: 64, z: 7 }) === false, "Yol direğin köşesinden geçiyor ama açık sayıldı. Adımların uzun, köşeyi atlıyorsun. Çeyrek blokta bir bak: Math.ceil(uzaklik(m, k) * 4)");
}, { bloklar: [["stonebrick", 4, 64, 3], ["stonebrick", 4, 65, 3], ["stonebrick", 4, 66, 3]] });
```

## Patlayan ateş topu
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "bloklar": [["grass", 0, 64, 6], ["tallgrass", 0, 65, 6], ["glass", -3, 64, 12], ["glass", -3, 65, 12], ["glass", -3, 66, 12], ["glass", -2, 64, 12], ["glass", -2, 65, 12], ["glass", -2, 66, 12], ["glass", -1, 64, 12], ["glass", -1, 65, 12], ["glass", -1, 66, 12], ["glass", 0, 64, 12], ["glass", 0, 65, 12], ["glass", 0, 66, 12], ["glass", 1, 64, 12], ["glass", 1, 65, 12], ["glass", 1, 66, 12], ["glass", 2, 64, 12], ["glass", 2, 65, 12], ["glass", 2, 66, 12], ["glass", 3, 64, 12], ["glass", 3, 65, 12], ["glass", 3, 66, 12]], "varliklar": [["zombie", 2.1, 11.2, {"yaw": 180}], ["zombie", -2.6, 10.4, {"yaw": 180}], ["zombie", 1, 13.6, {"yaw": 180}]]}
bravo: Menzili, duvarı, alanı ve siperi olan bir ateş topu. Bundan sonrası yalnızca süs.

Parçaları birleştir. Top üç durumda patlar:

- **Duvar:** bir önceki noktada, duvarın önünde patlar.
- **Hedef:** `carpti` birini bulduysa olduğu yerde patlar.
- **Menzil:** `MENZIL` blok gittiyse yine patlar.

Yarıçap 4, hasar 16. `duvarMi`, `acikMi`, `carpti` ve `uzaklik` aşağıda hazır.

```gorev
`ilerle` ve `patla` fonksiyonlarını yaz. Top her tickte bir adım gitsin; duvarda, birine değince ya da `MENZIL` bitince 4 blok yarıçaplı, 16 hasarlı patlasın. Hasar **atanın adına** verilsin, uzaklıkla azalsın (en az dörtte bir), duvarın arkasına geçmesin, atana dokunmasın.
```

```baslangic
var MENZIL = 18;

function ilerle(c, m, atan)
{

}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        if (duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o)) return false;
    }

    return true;
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```adimlar
1. `ilerle` başında eski noktayı sakla: `var once = { x: m.x, y: m.y, z: m.z };`
2. Konumu bir adım ilerlet, `m.yol++` yaz.
3. Duvarsa: `return patla(c, once, atan, 4, 16);`
4. `iz(c, m)` çiz. `carpti` bulduysa ya da `m.yol >= MENZIL` ise `return patla(c, m, atan, 4, 16);`
5. Hiçbiri değilse bir sonraki ticke iş bırak.
6. `patla` içinde yarıçaptakileri gez: atanı ve cansızı atla, `acikMi` değilse atla, payı hesapla, `damageAs` ver.
```

```cozum
var MENZIL = 18;

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);

    if (carpti(c, m, atan) || m.yol >= MENZIL) return patla(c, m, atan, 4, 16);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        if (duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o)) return false;
    }

    return true;
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
var MENZIL = 18;

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, m, atan, 4, 16);

    iz(c, m);

    if (carpti(c, m, atan) || m.yol >= MENZIL) return patla(c, m, atan, 4, 16);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        if (duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o)) return false;
    }

    return true;
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
var MENZIL = 18;

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);

    if (carpti(c, m, atan)) return patla(c, m, atan, 4, 16);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        if (duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o)) return false;
    }

    return true;
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```yanlis
var MENZIL = 18;

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return patla(c, once, atan, 4, 16);

    iz(c, m);

    if (carpti(c, m, atan) || m.yol >= MENZIL) return patla(c, m, atan, 4, 16);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function patla(c, m, atan, yaricap, hasar)
{
    efekt(c, m);

    var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);

    for (var i = 0; i < l.size(); i++)
    {
        var v = l.get(i);

        if (!v.isLivingBase()) continue;

        if (!acikMi(c, m, v.getPosition())) continue;

        var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;

        v.damageAs(atan, hasar * Math.max(0.25, pay));
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function acikMi(c, m, k)
{
    var adim = Math.ceil(uzaklik(m, k) * 4);

    for (var i = 1; i < adim; i++)
    {
        var o = i / adim;

        if (duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o)) return false;
    }

    return true;
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */
function uzaklik(m, k)
{
    return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function efekt(c, m)
{
    parcacik(c, "lava", m, 25, 0.4);
    parcacik(c, "largesmoke", m, 15, 0.5);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);
}
```

```ipucu
Duvarın içinde patlatırsan `acikMi` ilk adımda duvar görür ve **kimse** hasar almaz. `once` bunun içindir.
```

```ipucu
Yakından duvara atan oyuncu kendi patlamasının içinde kalır. `v.isSame(atan)` onu korur. İstersen bu satırı kaldırıp "kendini de yakan" bir top yaparsın.
```

```denetim
function duvar() { var l = []; for (var x = -3; x <= 3; x++) for (var y = 64; y < 67; y++) l.push(["glass", x, y, 12]); return l; }
function E(l, bos) { return { gercekHasar: true, bloklar: bos ? [] : duvar(), varliklar: l.map(function (k) { return ["villager", k[0], k[1], { can: 100 }]; }) }; }
function giden(d) { d.calistir(); d.bekle(30); return d.ortam.varliklar.map(function (v) { return 100 - v._.can; }); }
dene("Duvarda patlıyor, yakına çok uzağa az", function (d) { var g = giden(d); d.olsun(d.iz("lava").length === 1, "Top duvarda bir kez patlamalıydı, " + d.iz("lava").length + " kez patladı."); d.olsun(g[0] > g[1] + 3 && g[1] >= 3.9, "Yakındaki " + g[0].toFixed(1) + ", uzaktaki " + g[1].toFixed(1) + " hasar aldı. Yakındaki çok, uzaktaki en az 4 almalı."); d.olsun(g[2] === 0, "Camın arkasındaki " + g[2].toFixed(1) + " hasar aldı, 0 olmalı."); }, E([[1.9, 11.3], [-2.6, 10.4], [1, 13.6]]));
dene("Hedefe değince patlıyor", function (d) { var g = giden(d); d.olsun(g[0] > 6, "Yoldaki köylüye değen top " + g[0].toFixed(1) + " hasar verdi."); d.olsun(d.iz("lava").length === 1 && d.iz("lava")[0][2] < 8.6, "Top köylüye değince patlamadı, yoluna devam etti."); }, E([[0.5, 8]]));
dene("Menzili bitince patlıyor", function (d) { d.calistir(); d.bekle(60); var l = d.iz("lava"); d.olsun(l.length === 1, l.length ? "Birden çok patlama oldu." : "Top menzili bitince patlamadı."); d.olsun(Math.abs(l[0][2] - 18.5) < 1.1, "Menzil 18 blok, patlama z " + l[0][2].toFixed(1) + " noktasında oldu."); d.olsun(!d.ortam.kuyruk.length, "Top patladı ama döngüsü sürüyor."); }, E([], true));
dene("Atana dokunmuyor", function (d) { d.ben.z = 10.5; d.calistir(); d.bekle(10); d.olsun(d.ben.can === 20, "Duvarın dibinden atan oyuncu kendi topundan hasar aldı, canı " + d.ben.can.toFixed(1) + "."); }, E([]));
dene("Yukarı ve doğuya da uçuyor", function (d) { d.ben.yaw = -90; d.ben.pitch = -20; d.calistir(); d.bekle(60); var l = d.iz("lava"); d.olsun(d.iz("flame").length > 10, "Top uçarken görünmüyor. Her adımda iz(c, m) çağır."); d.olsun(l.length === 1 && Math.abs(l[0][0] - 17.4) < 1.1 && Math.abs(l[0][1] - 71.8) < 1.1, "Doğuya ve 20 derece yukarı atılan top " + (l[0] ? "(" + l[0].slice(0, 3).map(function (n) { return n.toFixed(1); }).join(", ") + ") noktasında patladı" : "patlamadı") + ", (17.4, 71.8, 0.5) civarı olmalıydı. x, y ve z'nin üçü de ilerlemeli."); }, E([], true));
dene("Biri atlanınca ötekiler unutulmuyor", function (d) { d.ben.z = 9.5; var g = giden(d); d.olsun(g[1] > 3, "Atan patlamanın yanındaydı, bir köylü de camın arkasındaydı; açıktaki köylü hasar almadı. Birini atlamak için return değil continue yaz."); }, E([[1, 13.6], [1.9, 11.3]]));
dene("Hasar atanın adına", function (d) { giden(d); var l = d.olay("hasar"); d.olsun(l.length > 0, "Köylüye hiç hasar gitmedi."); d.olsun(l.every(function (e) { return e.tur === "mob"; }), "Köylü hasar aldı ama kimin vurduğu belli değil: öldürürsen sana sayılmaz. damage yerine v.damageAs(atan, ...) yaz."); }, E([[1.9, 11.3]]));
dene("Top yolu adım adım gidiyor", function (d) { d.calistir(); d.bekle(5); d.olsun(!d.iz("lava").length && d.iz("flame").length < 10, "Top beş tickte bütün yolu bitirdi, uçtuğu görünmüyor. ilerle'yi doğrudan çağırma; sonraki adımı bir sonraki ticke bırak: c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });"); }, E([], true));
```

## Zor hali: buz topu
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "bloklar": [["water", -3, 63, 9], ["water", -3, 63, 10], ["water", -3, 63, 11], ["water", -3, 63, 12], ["water", -3, 63, 13], ["water", -2, 63, 9], ["water", -2, 63, 10], ["water", -2, 63, 11], ["water", -2, 63, 12], ["water", -2, 63, 13], ["water", -1, 63, 9], ["water", -1, 63, 10], ["water", -1, 63, 11], ["water", -1, 63, 12], ["water", -1, 63, 13], ["water", 0, 63, 9], ["water", 0, 63, 10], ["water", 0, 63, 11], ["water", 0, 63, 12], ["water", 0, 63, 13], ["water", 1, 63, 9], ["water", 1, 63, 10], ["water", 1, 63, 11], ["water", 1, 63, 12], ["water", 1, 63, 13], ["water", 2, 63, 9], ["water", 2, 63, 10], ["water", 2, 63, 11], ["water", 2, 63, 12], ["water", 2, 63, 13], ["water", 3, 63, 9], ["water", 3, 63, 10], ["water", 3, 63, 11], ["water", 3, 63, 12], ["water", 3, 63, 13], ["stonebrick", -3, 64, 14], ["stonebrick", -3, 65, 14], ["stonebrick", -2, 64, 14], ["stonebrick", -2, 65, 14], ["stonebrick", -1, 64, 14], ["stonebrick", -1, 65, 14], ["stonebrick", 0, 64, 14], ["stonebrick", 0, 65, 14], ["stonebrick", 1, 64, 14], ["stonebrick", 1, 65, 14], ["stonebrick", 2, 64, 14], ["stonebrick", 2, 65, 14], ["stonebrick", 3, 64, 14], ["stonebrick", 3, 65, 14]], "kontrol": [["sonra", 200, "10 sn geç"], ["fonk", "kir", "Buzu tahtayla değiştir"]]}
bravo: Havuz dondu, on saniye sonra çözüldü. Arada değişen bloğa dokunmadın.

Buz topu patladığı yerde suyu dondursun, on saniye sonra eski haline dönsün. Suyu bulup buz koymak kolay. Asıl iş **geri almak**.

Dondurduğun her bloğun yerini bir listeye yaz ve o listeyi on saniye sonrasına taşı. Geri alırken yarıçapı yeniden tarama: gölde zaten duran gerçek buzları da eritirsin.

Bir soru daha var: o on saniyede biri buzu kırıp yerine tahta koyduysa? Körlemesine su basarsan yaptığını silersin. Önce "hâlâ benim buzum mu" diye bak.

Suyun yüzeyi `y` 63'te. Patlamanın çevresinde yana 3, öne 3 bloğa bak.

```gorev
`buzla` içindeki döngüde su olan yerleri (su yüzeyi y 63) buza çevirip `yerler` listesine yaz. `coz` listedeki yerlerden hâlâ buz olanları suya döndürsün.
```

```baslangic
var MENZIL = 18;

function buzla(c, m)
{
    var w = c.getWorld(),
        buz = mappet.createBlockState("minecraft:ice", 0),
        x = Math.floor(m.x),
        z = Math.floor(m.z),
        yerler = [];

    kar(c, m);

    for (var dx = -3; dx <= 3; dx++)
    {
        for (var dz = -3; dz <= 3; dz++)
        {

        }
    }

    c.scheduleScript(200, function (c2) { coz(c2, yerler); });
}

function coz(c, yerler)
{

}

function kir(c)
{
    c.getWorld().setBlock(mappet.createBlockState("minecraft:planks", 0), 0, 63, 11);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return buzla(c, once);

    iz(c, m);

    if (carpti(c, m, atan) || m.yol >= MENZIL) return buzla(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

function kar(c, m)
{
    parcacik(c, "snowballpoof", m, 30, 0.6);
    c.getWorld().playSound("minecraft:block.glass.break", m.x, m.y, m.z, 1, 1.5);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}
```

```adimlar
1. İç döngüde su değilse atla: `if (w.getBlock(x + dx, 63, z + dz).getBlockId() !== "minecraft:water") continue;`
2. Buzu koy: `w.setBlock(buz, x + dx, 63, z + dz);`
3. Yerini yaz: `yerler.push([x + dx, z + dz]);`
4. `coz` içinde suyu hazırla: `mappet.createBlockState("minecraft:water", 0)`
5. Listeyi gez. Blok hâlâ `minecraft:ice` ise suyu koy.
6. **Çalıştır**, **Buzu tahtayla değiştir**, **10 sn geç**. Tahta yerinde kalmalı.
```

```cozum
var MENZIL = 18;

function buzla(c, m)
{
    var w = c.getWorld(),
        buz = mappet.createBlockState("minecraft:ice", 0),
        x = Math.floor(m.x),
        z = Math.floor(m.z),
        yerler = [];

    kar(c, m);

    for (var dx = -3; dx <= 3; dx++)
    {
        for (var dz = -3; dz <= 3; dz++)
        {
            if (w.getBlock(x + dx, 63, z + dz).getBlockId() !== "minecraft:water") continue;

            w.setBlock(buz, x + dx, 63, z + dz);
            yerler.push([x + dx, z + dz]);
        }
    }

    c.scheduleScript(200, function (c2) { coz(c2, yerler); });
}

function coz(c, yerler)
{
    var w = c.getWorld(),
        su = mappet.createBlockState("minecraft:water", 0);

    yerler.forEach(function (y)
    {
        if (w.getBlock(y[0], 63, y[1]).getBlockId() === "minecraft:ice") w.setBlock(su, y[0], 63, y[1]);
    });
}

function kir(c)
{
    c.getWorld().setBlock(mappet.createBlockState("minecraft:planks", 0), 0, 63, 11);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return buzla(c, once);

    iz(c, m);

    if (carpti(c, m, atan) || m.yol >= MENZIL) return buzla(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

function kar(c, m)
{
    parcacik(c, "snowballpoof", m, 30, 0.6);
    c.getWorld().playSound("minecraft:block.glass.break", m.x, m.y, m.z, 1, 1.5);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}
```

```yanlis
var MENZIL = 18;

function buzla(c, m)
{
    var w = c.getWorld(),
        buz = mappet.createBlockState("minecraft:ice", 0),
        x = Math.floor(m.x),
        z = Math.floor(m.z),
        yerler = [];

    kar(c, m);

    for (var dx = -3; dx <= 3; dx++)
    {
        for (var dz = -3; dz <= 3; dz++)
        {
            if (w.getBlock(x + dx, 63, z + dz).getBlockId() !== "minecraft:water") continue;

            w.setBlock(buz, x + dx, 63, z + dz);
            yerler.push([x + dx, z + dz]);
        }
    }

    c.scheduleScript(200, function (c2) { coz(c2, yerler); });
}

function coz(c, yerler)
{
    var w = c.getWorld(),
        su = mappet.createBlockState("minecraft:water", 0);

    yerler.forEach(function (y)
    {
        w.setBlock(su, y[0], 63, y[1]);
    });
}

function kir(c)
{
    c.getWorld().setBlock(mappet.createBlockState("minecraft:planks", 0), 0, 63, 11);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return buzla(c, once);

    iz(c, m);

    if (carpti(c, m, atan) || m.yol >= MENZIL) return buzla(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

function kar(c, m)
{
    parcacik(c, "snowballpoof", m, 30, 0.6);
    c.getWorld().playSound("minecraft:block.glass.break", m.x, m.y, m.z, 1, 1.5);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}
```

```yanlis
var MENZIL = 18;

function buzla(c, m)
{
    var w = c.getWorld(),
        buz = mappet.createBlockState("minecraft:ice", 0),
        x = Math.floor(m.x),
        z = Math.floor(m.z),
        yerler = [];

    kar(c, m);

    for (var dx = -3; dx <= 3; dx++)
    {
        for (var dz = -3; dz <= 3; dz++)
        {
            w.setBlock(buz, x + dx, 63, z + dz);
            yerler.push([x + dx, z + dz]);
        }
    }

    c.scheduleScript(200, function (c2) { coz(c2, yerler); });
}

function coz(c, yerler)
{
    var w = c.getWorld(),
        su = mappet.createBlockState("minecraft:water", 0);

    yerler.forEach(function (y)
    {
        if (w.getBlock(y[0], 63, y[1]).getBlockId() === "minecraft:ice") w.setBlock(su, y[0], 63, y[1]);
    });
}

function kir(c)
{
    c.getWorld().setBlock(mappet.createBlockState("minecraft:planks", 0), 0, 63, 11);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ilerle(c, m, atan)
{
    var once = { x: m.x, y: m.y, z: m.z };

    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.yol++;

    if (duvarMi(c, m.x, m.y, m.z)) return buzla(c, once);

    iz(c, m);

    if (carpti(c, m, atan) || m.yol >= MENZIL) return buzla(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);
}

function duvarMi(c, x, y, z)
{
    var w = c.getWorld(),
        bx = Math.floor(x),
        by = Math.floor(y),
        bz = Math.floor(z);

    return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);
}

function carpti(c, m, atan)
{
    var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);
    }

    return null;
}

function kar(c, m)
{
    parcacik(c, "snowballpoof", m, 30, 0.6);
    c.getWorld().playSound("minecraft:block.glass.break", m.x, m.y, m.z, 1, 1.5);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}
```

```ipucu
`getBlockId()` başında `minecraft:` olan tam adı verir. `"water"` ile karşılaştırırsan hiçbir zaman eşit çıkmaz.
```

```ipucu
Zamanlanmış iş sunucu kapanınca silinir ve buz kalır. Önemli yerlerde listeyi deftere de yaz, açılışta çöz. Zaman aşımı dersinde yolunu görmüştün.
```

```denetim
var HAVUZ = []; for (var x = -3; x <= 3; x++) { for (var z = 9; z <= 13; z++) HAVUZ.push(["water", x, 63, z]); for (var y = 64; y < 66; y++) HAVUZ.push(["stonebrick", x, y, 14]); }
function say(d, id) { var n = 0; for (var x = -4; x <= 4; x++) for (var z = 7; z <= 15; z++) if (d.blok(x, 63, z) === id) n++; return n; }
dene("Su donuyor, toprak donmuyor", function (d) { d.calistir(); d.bekle(25); var n = say(d, "ice"); d.olsun(n >= 20, "Havuzda " + n + " buz var, en az 20 olmalı."); d.olsun(say(d, "ice") + say(d, "water") === 35, "Havuz 35 blok su, şimdi su ve buz toplamı " + (say(d, "ice") + say(d, "water")) + ". Yalnız suyu dondur."); }, { bloklar: HAVUZ });
dene("On saniye sonra çözülüyor", function (d) { d.calistir(); d.bekle(25); d.bekle(120); d.olsun(say(d, "ice") > 0, "Buz 10 saniye dolmadan çözüldü."); d.bekle(100); d.olsun(say(d, "ice") === 0 && say(d, "water") === 35, "On saniye geçti, havuzda " + say(d, "ice") + " buz ve " + say(d, "water") + " su var. 35 su olmalı."); }, { bloklar: HAVUZ });
dene("Arada konan bloğa dokunmuyor", function (d) { d.calistir(); d.bekle(25); d.calistir("kir"); d.bekle(220); d.olsun(d.blok(0, 63, 11) === "planks", "Biri buzu kırıp tahta koymuştu, çözülünce tahta silindi. Önce hâlâ buz mu diye bak."); }, { bloklar: HAVUZ });
dene("Başka yerdeki havuzda da çalışıyor", function (d) { d.ben.x = 13.5; d.calistir(); d.bekle(25); var n = 0; for (var x = 9; x <= 17; x++) for (var z = 7; z <= 15; z++) if (d.blok(x, 63, z) === "ice") n++; d.olsun(n >= 20, "Havuz x 13 çevresindeyken yalnız " + n + " blok buz oldu. Yer, topun düştüğü noktaya göre olmalı: x + dx, z + dz"); d.bekle(220); d.olsun(d.blok(13, 63, 11) === "water", "x 13 çevresindeki buz on saniye sonra çözülmedi. Listeye x + dx ve z + dz yaz."); }, { bloklar: HAVUZ.map(function (b) { return [b[0], b[1] + 13, b[2], b[3]]; }) });
```

## Kendi oyununda yap
Topunu kendi dünyanda duvara, ota ve köşeye karşı dene.

```liste
- `duvarMi` ve `patla` fonksiyonlarını `atestopu` scriptine ekle, kaydet :: Panel `=`, **Scriptler**, `CTRL + S`.
- Uzun otların arasından ateş et :: Top otta duruyorsa `hasCollision` yerine `isAir` kalmıştır.
- Eksi koordinatlı bir yerde duvara at :: Duvarın kenarından geçiyorsa `Math.floor` eksiktir.
- Bir zombiyi duvarın önüne, birini arkasına koy :: Arkadaki hiç hasar almamalı.
- Açık kapıya da at :: Açık kapının da çarpışma kutusu vardır, top onda durur. Bu bir hata değil, bloğun kuralı.
```

## Son

- Duvar sorusu: `Math.floor`, sonra `hasCollision(w, x, y, z)`. `isAir` ota takılır.
- Patlama noktası duvarın içi değil, bir önceki adımdır.
- Pay `1 - uzaklık / yarıçap`, altına bir sınır koy.
- `getEntities` duvarı bilmez, araya sen bakarsın.
- Geçici değişikliğin listesini tut, geri alırken "hâlâ benim mi" diye sor.

Topun artık tam. Peki ya hedef kendini korursa? Sıradaki derste hasarın içine gireceksin: kalkan, zırh ve kaybolan ek hasar.
