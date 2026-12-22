# Mermi: her tick bir adım
slug: mermi-hareketi
seviye: zor
bolum: Yetenek sistemi
sure: 13
simge: blaze_rod
ozet: Asadan ateş topu çıkar, kıvılcım bırakarak yirmi blok gider ve söner.
hedef: Konumu ve hızı olan, her tick bir adım atan, ömrü dolunca sönen bir mermi yazacaksın.

Defterin kenarına çöp adam çizip sayfaları hızla çevirdin mi? Her sayfada adam bir parmak ilerler, sen koştuğunu görürsün.

Mermi de öyle yapılır. Havada uçan bir nesne yoktur. Her tick bir öncekinden biraz ileriye parçacık konur ve göz onu uçan bir top sanır.

## Gözden çıkar
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true}
bravo: Top artık göz hizasında ve bir adım önünde doğuyor. Nereye bakarsan oraya.

Elinde bir alaz çubuğu var. Sağ tıklayınca `ates` bir **mermi kaydı** (`m`) yapıyor ve `ciz` onun olduğu yere kıvılcım koyuyor.

Ama kıvılcım ayaklarının dibinde çıkıyor. `getPosition()` oyuncunun **ayağını** verir, bakış ise gözden çıkar. Ayrıca tam gözün içinde doğan top ekranını kapatır. Bir blok ileride doğmalı.

```gorev
`m` kaydının başlangıcını düzelt: göz hizasında (`p.getEyeHeight()`) ve bakış yönünde bir blok ileride olsun.
```

```baslangic
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x, y: k.y, z: k.z };

    ciz(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```adimlar
1. `m` kaydındaki `y` değerine göz boyunu ekle: `k.y + p.getEyeHeight()`
2. Bir blok ileri gitmek için üç eksene de bakış yönünü ekle: `k.x + yon.x`, `... + yon.y`, `k.z + yon.z`
3. **Çalıştır**'a bas. Sonra **Tıkla ve gez** ile başını çevirip sağ tıkla: kıvılcım hep baktığın yerde çıkmalı.
```

```cozum
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x + yon.x, y: k.y + p.getEyeHeight() + yon.y, z: k.z + yon.z };

    ciz(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```yanlis
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x + yon.x, y: k.y + yon.y, z: k.z + yon.z };

    ciz(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```yanlis
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x, y: k.y + p.getEyeHeight() + yon.y, z: k.z + 1 };

    ciz(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```ipucu
`getLook()` bir blok boyunda bir ok verir: `x`, `y`, `z` parçaları vardır. Konuma eklemek "bir blok ileri" demektir.
```

```ipucu
Üç satır birden: `{ x: k.x + yon.x, y: k.y + p.getEyeHeight() + yon.y, z: k.z + yon.z }`
```

```denetim
function ilk(d) { var l = d.iz(); d.olsun(l.length > 0, "Hiç parçacık çıkmadı."); d.olsun(l[0].slice(0, 3).every(function (n) { return typeof n === "number" && isFinite(n); }), "Kıvılcımın yeri bir sayı çıkmadı. getEyeHeight ve öteki get fonksiyonları parantezle çağrılır: p.getEyeHeight()"); return l[0]; }
function yakin(a, x, y, z) { return Math.abs(a[0] - x) < 0.12 && Math.abs(a[1] - y) < 0.12 && Math.abs(a[2] - z) < 0.12; }
function yer(a) { return a.slice(0, 3).map(function (n) { return n.toFixed(1); }).join(", "); }
dene("Göz hizasında, bir blok önde", function (d) { d.calistir(); var a = ilk(d); d.olsun(yakin(a, 0.5, 65.6, 1.5), "Düz bakınca kıvılcım 0.5, 65.6, 1.5 noktasında çıkmalı. Şu an " + yer(a) + "."); });
dene("Yana ve yukarı bakınca da doğru", function (d) { d.ben.yaw = 90; d.ben.pitch = -30; d.calistir(); var a = ilk(d); d.olsun(yakin(a, -0.4, 66.1, 0.5), "Batıya ve yukarı bakınca kıvılcım -0.4, 66.1, 0.5 noktasında çıkmalı. Şu an " + yer(a) + "."); });
```

## Lazer değil, mermi
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true}
bravo: Top uçuyor. Her tick bir adım atıyor ve ömrü bitince döngü kendini kapatıyor.

Bu kodda mermi yirmi adım atıyor. **Çalıştır** ve bak: top uçmuyor, bir anda yirmi blokluk bir çizgi beliriyor.

`while` döngüsü bütün adımları **aynı tickte** bitirir. Oyuncunun ekranına hepsi birden gider. Uçuş görmek için adımların arasında zaman geçmeli: bir adım at, sonraki ticke iş bırak.

Merminin bilgisi `m` kaydında durur ve bir sonraki ticke onunla birlikte gider. `omur` kaç adımı kaldığını söyler. O biterse yeni iş kurulmaz ve döngü orada durur.

```gorev
`ilerle` bir çağrıda **tek adım** atsın. Ömrü kaldıysa bir sonraki tickte kendini yeniden çağırsın.
```

```baslangic
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    while (m.omur > 0)
    {
        m.x += m.yon.x;
        m.y += m.yon.y;
        m.z += m.yon.z;

        ciz(c, m);
        m.omur--;
    }
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```adimlar
1. `while (m.omur > 0)` satırını ve onun süslü parantezlerini kaldır. İçindeki satırlar kalsın.
2. `m.omur--;` satırının altına yaz: `if (m.omur > 0) c.scheduleScript(0, function (c2) { ilerle(c2, m); });`
3. **Çalıştır**. Top saniyede yirmi blok hızla tahtaya gitmeli.
```

```cozum
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;

    ciz(c, m);
    m.omur--;

    if (m.omur > 0) c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```baska
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;

    ciz(c, m);

    if (--m.omur <= 0) return;
    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```yanlis
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;

    ciz(c, m);
    m.omur--;

    if (m.omur > 0) c.scheduleScript(1, function (c2) { ilerle(c2, m); });
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```yanlis
function main(c)
{
    ates(c, c.getSubject());
}

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;

    ciz(c, m);
    m.omur--;

    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}
```

```ipucu
Sıfır "hemen" değil, "bir sonraki tickte" demektir. Zamanlanmış işin içinde 1 yazarsan araya bir boş tick girer ve top yarı hızda gider.
```

```ipucu
Kaydı ikinci kez kurma. `ilerle(c2, m)` aynı `m` kaydını taşır, konumu ve ömrü kaldığı yerden sürer.
```

```denetim
dene("Her tick tek adım", function (d) { d.calistir(); d.bekle(40); var l = d.iz(), s = {}; l.forEach(function (a) { s[a[3]] = (s[a[3]] || 0) + 1; }); var n = Object.keys(s).length; d.olsun(n >= 19, "Top " + l.length + " noktada göründü ama hepsi " + n + " tickte çizildi. Her tickte bir nokta olmalı."); });
dene("Saniyede yirmi blok gidiyor", function (d) { d.calistir(); d.bekle(11); var l = d.iz(), z = l[l.length - 1][2]; d.olsun(z > 9.4, "Yarım saniyede 10 blok gitmeliydi, " + (z - 0.5).toFixed(0) + " blok gitti. Bekleme 0 tick olmalı."); });
dene("Ömrü bitince duruyor", function (d) { d.calistir(); d.bekle(60); var l = d.iz(); d.olsun(!d.ortam.kuyruk.length, "Üç saniye geçti, mermi hâlâ gidiyor. Ömrü bitince yeni iş kurulmamalı."); d.olsun(l.length === 20, "Yirmi adım beklenirdi, " + l.length + " adım atıldı."); });
```

## Ne kadar hızlı?
Mermi her tickte 1 blok gidiyor. Sunucu saniyede 20 tick çalışır. Mermi saniyede kaç blok gider?

```secenek
- [ ] 1 blok. :: O bir tickte gittiği yol. Saniyede yirmi tick var.
- [x] 20 blok. :: Doğru. Tickteki yol × 20. Koşan bir oyuncu saniyede yaklaşık 5,6 blok gider, bu mermiden kaçamaz.
- [ ] Sunucu ne kadar hızlıysa o kadar. :: Yavaşlayan sunucuda tickler gecikir ve mermi de yavaşlar. Ama tick başına yol hep aynıdır, sağlıklı sunucuda sonuç 20 bloktur.
```

## Hızlı mermi hedefi atlar
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "kontrol": [["git", 0.5, 0.5, "Çizgide dur"], ["git", 0.5, 1.5, "Bir blok ileri"]]}
bravo: Mermi hâlâ saniyede 40 blok gidiyor ama yarım blokta bir bakıyor. Tahta artık elinden kurtulamaz.

Hızı iki katına çıkardık: `HIZ = 2`, yani saniyede 40 blok. Tahtaya ateş et. Mermi içinden geçip gidiyor.

Mermi 20.5 noktasında, tahta 21'de başlıyor. Bir sonraki adım 22.5: tahtanın **arkası**. İkisinin arasına hiç bakılmadı. Bir blok ileriden atınca tutuyor, çünkü duraklar kaydı. Oyuncular buna "bazen vurmuyor" der.

Çözüm, bir tickteki yolu parçalara bölmek. Mermi yine 2 blok gitsin ama dört kez yarımşar blok atsın ve **her parçada** baksın.

```gorev
`ilerle` içinde yolu `PARCA` parçaya böl. Her parçada ilerle, çiz ve hedefe bak. Tickte gidilen toplam yol yine `HIZ` blok olsun.
```

```baslangic
var HIZ = 2,
    PARCA = 4;

function ilerle(c, m)
{
    m.x += m.yon.x * HIZ;
    m.y += m.yon.y * HIZ;
    m.z += m.yon.z * HIZ;

    ciz(c, m);
    if (hedefte(c, m)) return vur(c, m);

    m.omur--;
    if (m.omur > 0) c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}

/** Mermi hedef tahtasının içindeyse true. */
function hedefte(c, m)
{
    return c.getWorld().getBlock(Math.floor(m.x), Math.floor(m.y), Math.floor(m.z)).getBlockId() === "minecraft:wool";
}

function vur(c, m)
{
    c.send("§aHedefe değdi!");
    c.getWorld().spawnParticles(mappet.getParticleType("lava"), true, m.x, m.y, m.z, 25, 0.3, 0.3, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.arrow.hit", m.x, m.y, m.z, 1, 1);
}
```

```adimlar
1. İlerleme, çizme ve bakma satırlarını bir döngüye al: `for (var i = 0; i < PARCA; i++)`
2. Döngünün içinde adımı küçült: `m.x += m.yon.x * HIZ / PARCA;`. Ötekiler de aynı.
3. `return vur(c, m);` döngünün içinde kalsın. Değince bütün fonksiyon biter, mermi devam etmez.
4. `omur` ve `scheduleScript` satırları döngünün **dışında** kalsın.
5. **Çizgide dur**, sağ tıkla. **Bir blok ileri**, yine sağ tıkla. İkisinde de değmeli.
```

```cozum
var HIZ = 2,
    PARCA = 4;

function ilerle(c, m)
{
    for (var i = 0; i < PARCA; i++)
    {
        m.x += m.yon.x * HIZ / PARCA;
        m.y += m.yon.y * HIZ / PARCA;
        m.z += m.yon.z * HIZ / PARCA;

        ciz(c, m);
        if (hedefte(c, m)) return vur(c, m);
    }

    m.omur--;
    if (m.omur > 0) c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}

/** Mermi hedef tahtasının içindeyse true. */
function hedefte(c, m)
{
    return c.getWorld().getBlock(Math.floor(m.x), Math.floor(m.y), Math.floor(m.z)).getBlockId() === "minecraft:wool";
}

function vur(c, m)
{
    c.send("§aHedefe değdi!");
    c.getWorld().spawnParticles(mappet.getParticleType("lava"), true, m.x, m.y, m.z, 25, 0.3, 0.3, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.arrow.hit", m.x, m.y, m.z, 1, 1);
}
```

```yanlis
var HIZ = 2,
    PARCA = 4;

function ilerle(c, m)
{
    for (var i = 0; i < PARCA; i++)
    {
        m.x += m.yon.x * HIZ;
        m.y += m.yon.y * HIZ;
        m.z += m.yon.z * HIZ;

        ciz(c, m);
        if (hedefte(c, m)) return vur(c, m);
    }

    m.omur--;
    if (m.omur > 0) c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}

/** Mermi hedef tahtasının içindeyse true. */
function hedefte(c, m)
{
    return c.getWorld().getBlock(Math.floor(m.x), Math.floor(m.y), Math.floor(m.z)).getBlockId() === "minecraft:wool";
}

function vur(c, m)
{
    c.send("§aHedefe değdi!");
    c.getWorld().spawnParticles(mappet.getParticleType("lava"), true, m.x, m.y, m.z, 25, 0.3, 0.3, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.arrow.hit", m.x, m.y, m.z, 1, 1);
}
```

```yanlis
var HIZ = 2,
    PARCA = 4;

function ilerle(c, m)
{
    for (var i = 0; i < PARCA; i++)
    {
        m.x += m.yon.x * HIZ / PARCA;
        m.y += m.yon.y * HIZ / PARCA;
        m.z += m.yon.z * HIZ / PARCA;

        ciz(c, m);
    }

    if (hedefte(c, m)) return vur(c, m);

    m.omur--;
    if (m.omur > 0) c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c, m);
}

function ciz(c, m)
{
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, m.x, m.y, m.z, 12, 0.08, 0.08, 0.08, 0.01);
}

/** Mermi hedef tahtasının içindeyse true. */
function hedefte(c, m)
{
    return c.getWorld().getBlock(Math.floor(m.x), Math.floor(m.y), Math.floor(m.z)).getBlockId() === "minecraft:wool";
}

function vur(c, m)
{
    c.send("§aHedefe değdi!");
    c.getWorld().spawnParticles(mappet.getParticleType("lava"), true, m.x, m.y, m.z, 25, 0.3, 0.3, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.arrow.hit", m.x, m.y, m.z, 1, 1);
}
```

```ipucu
Bakma satırı döngünün dışında kalırsa yalnızca son parçaya bakılır, yani hiçbir şey değişmez.
```

```ipucu
Kural: parça boyu hedeften küçük olsun. Zombi 0,6 blok enindedir, yarım blokluk parça onu kaçırmaz.
```

```denetim
var TAHTA = []; for (var x = -2; x < 3; x++) for (var y = 64; y < 69; y++) TAHTA.push(["wool", x, y, 21]);
function at(d, z) { d.ben.z = z; d.calistir(); d.bekle(25); d.olsun(d.gordu("hedefe degdi"), "z " + z + " noktasından atılan mermi tahtanın içinden geçti. Her parçada hedefe bakılmalı."); var u = Math.max.apply(null, d.iz("flame").map(function (a) { return a[2]; })); d.olsun(u < 22, "Mermi tahtaya değdi ama yoluna devam etti (z " + u.toFixed(1) + ")."); }
dene("Çizgiden atınca değiyor", function (d) { at(d, 0.5); }, { bloklar: TAHTA });
dene("Bir blok ileriden de değiyor", function (d) { at(d, 1.5); at(d, 1.2); }, { bloklar: TAHTA });
dene("Hız aynı kaldı", function (d) { d.calistir(); d.bekle(4); var l = d.iz("flame"), t0 = l[0][3], son = l.filter(function (a) { return a[3] === t0 + 3; }).pop(); d.olsun(son && Math.abs(son[2] - 8.5) < 0.6, "Dört tickte 8 blok gitmeliydi, " + (son ? (son[2] - 0.5).toFixed(1) : 0) + " blok gitti. Adımı PARCA sayısına böl."); });
dene("Yana ve yukarı da aynı hızda", function (d) { d.ben.yaw = -45; d.ben.pitch = -30; d.calistir(); d.bekle(4); var l = d.iz("flame"), t0 = l[0][3], s = l.filter(function (a) { return a[3] === t0 + 3; }).pop() || [0, 0, 0]; d.olsun(Math.abs(s[0] - 5.4) < 0.4 && Math.abs(s[1] - 69.62) < 0.4 && Math.abs(s[2] - 5.4) < 0.4, "Yukarı ve çapraz atılan mermi dört tick sonra (" + s.slice(0, 3).map(function (n) { return Number(n).toFixed(1); }).join(", ") + ") noktasında, (5.4, 69.6, 5.4) olmalıydı. x, y ve z satırları aynı kalıpta olsun."); }, { bloklar: [] });
```

## Ateş topu
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true}
bravo: Asadan çıkıyor, kıvılcım bırakıyor, yirmi blok sonra sönüyor. Art arda atsan da hiçbiri ötekine karışmıyor.

Şimdi bütününü sen yaz. Süsler hazır: `iz(c, m)` topu ve dumanını çizer, `son(c, m)` sönme dumanını ve sesini verir.

Bir tuzak: mermi kaydını scriptin tepesindeki tek bir kutuya koyma. İkinci atış birincinin kaydını ezer ve havadaki top yok olur. Her atış **kendi kaydını** yapar ve onu yanında taşır.

```gorev
`ates` göz hizasından, bakılan yöne giden, ömrü 20 olan bir kayıt yapsın ve `ilerle` fonksiyonunu başlatsın. `ilerle` her tick 1 blok gitsin, `iz` çizsin, ömrü bitince `son` çağırsın.
```

```baslangic
function ates(c, p)
{

}

function ilerle(c, m)
{

}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```adimlar
1. `ates` içinde kaydı yap: `{ x: ..., y: ..., z: ..., yon: p.getLook(), omur: 20 }`
2. İstersen çıkış sesini ver: `c.getWorld().playSound("minecraft:entity.blaze.shoot", m.x, m.y, m.z, 1, 1.2);`
3. `ilerle(c, m);` ile yola çıkar.
4. `ilerle` içinde: konumu artır, ömrü azalt, `iz(c, m);`
5. Ömrü bittiyse `return son(c, m);`, bitmediyse bir sonraki ticke iş bırak.
6. **Çalıştır**, sonra hızlı hızlı sağ tıkla. Birkaç top aynı anda uçmalı.
```

```cozum
function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    c.getWorld().playSound("minecraft:entity.blaze.shoot", m.x, m.y, m.z, 1, 1.2);
    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```yanlis
var m = {};

function ates(c, p)
{
    var k = p.getPosition();

    m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    ilerle(c);
}

function ilerle(c)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, ilerle);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```yanlis
function ates(c, p)
{
    var k = p.getPosition(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 };

    c.getWorld().playSound("minecraft:entity.blaze.shoot", m.x, m.y, m.z, 1, 1.2);
    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```ipucu
`ilerle` şu sırayla gider: yürü, ömrü azalt, çiz, bittiyse bitir, bitmediyse yeniden kur.
```

```ipucu
`return son(c, m);` iki iş yapar: sönme efektini verir ve fonksiyondan çıkar. Altındaki `scheduleScript` satırına gelinmez.
```

```denetim
dene("Yirmi blok uçuyor", function (d) { d.calistir(); d.bekle(40); var l = d.iz("flame"); d.olsun(l.length >= 18, "Top " + l.length + " adımda göründü, 20 beklenir."); var z = l[l.length - 1][2]; d.olsun(Math.abs(l[0][1] - 65.62) < 0.1, "Top göz hizasında (y 65.6) uçmalı, şu an y " + l[0][1].toFixed(1) + "."); d.olsun(z > 18.9 && z < 21.6, "Top yirmi blok gitmeliydi, " + (z - 0.5).toFixed(1) + " blok gitti."); });
dene("Sonunda sönüyor", function (d) { d.calistir(); d.bekle(70); d.olsun(d.iz("largesmoke").length === 1, d.iz("largesmoke").length ? "Sönme efekti birden çok kez geldi." : "Ömrü bitti ama son(c, m) çağrılmadı."); d.olsun(!d.ortam.kuyruk.length, "Top söndü ama döngüsü hâlâ sürüyor."); });
dene("Art arda iki atış karışmıyor", function (d) { d.calistir(); d.bekle(8); d.ben.yaw = 90; d.calistir(); d.bekle(50); var l = d.iz("flame"); d.olsun(l.length, "Hiç top çıkmadı."); var g = Math.max.apply(null, l.map(function (a) { return a[2]; })), b = Math.min.apply(null, l.map(function (a) { return a[0]; })); d.olsun(g > 18, "İkinci atışı yapınca ilk top " + (g - 0.5).toFixed(0) + " blokta kayboldu. Her atışın kendi kaydı olmalı."); d.olsun(b < -18, "İkinci top batıya yirmi blok gitmeliydi, " + (0.5 - b).toFixed(0) + " blok gitti."); });
dene("Yukarı atılan top yükseliyor", function (d) { d.ben.pitch = -30; d.calistir(); d.bekle(40); var l = d.iz("flame"), s = l[l.length - 1] || [0, 0, 0]; d.olsun(Math.abs(s[1] - 75.6) < 1.1, "30 derece yukarı atılan top yirmi adım sonra y " + s[1].toFixed(1) + " yüksekliğinde, 75.6 olmalıydı. y de yon.y kadar değişmeli."); });
dene("Her tick bir blok", function (d) { d.calistir(); d.bekle(10); var l = d.iz("flame"), n = l.length ? l[l.length - 1][2] - 0.5 : 0; d.olsun(n > 8.9, "Top 10 tickte " + n.toFixed(0) + " blok gitti, 10 civarı olmalı. Her tick çalışması için scheduleScript(0, ...) yaz: 1 yazınca araya boş bir tick girer."); });
```

## Zor hali: düşen top
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true}
bravo: Tek bir küçük eksi, düz çizgiyi yay yaptı. Ok, kar topu ve el bombası da böyle uçar.

Topu biraz yukarı at, bir yay çizip yere düşsün. Bunun için `yon` yetmez, çünkü yön uçuş boyunca değişecek. Kayıtta bu kez `hiz` var: bir tickte her eksende gidilen yol.

Yerçekimi konumu değil **hızı** değiştirir. Her tick `hiz.y` değerinden küçük bir sayı eksilir. İlk ticklerde fark edilmez, sonra birikir ve top gittikçe hızlı düşer.

```gorev
Her tick `m.hiz.y` değerini `CEKIM` kadar azalt. Top yere (`y` 64'ün altı) inince `son` ile bitsin.
```

```baslangic
var CEKIM = 0.04;

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, hiz: { x: yon.x, y: yon.y, z: yon.z }, omur: 60 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.hiz.x;
    m.y += m.hiz.y;
    m.z += m.hiz.z;

    m.omur--;

    iz(c, m);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```adimlar
1. `ilerle` içinde, konum satırlarının altına yaz: `m.hiz.y -= CEKIM;`
2. Bitiş koşuluna yeri de ekle: `if (m.y < 64 || m.omur <= 0) return son(c, m);`
3. **Çalıştır**. Sonra **Tıkla ve gez** ile yukarı bakıp at: yay büyür.
4. `CEKIM` değerini 0.1 ve 0.01 yapıp farkına bak.
```

```cozum
var CEKIM = 0.04;

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, hiz: { x: yon.x, y: yon.y, z: yon.z }, omur: 60 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.hiz.x;
    m.y += m.hiz.y;
    m.z += m.hiz.z;

    m.hiz.y -= CEKIM;
    m.omur--;

    iz(c, m);

    if (m.y < 64 || m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```yanlis
var CEKIM = 0.04;

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, hiz: { x: yon.x, y: yon.y, z: yon.z }, omur: 60 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.hiz.x;
    m.y += m.hiz.y;
    m.z += m.hiz.z;

    m.y -= CEKIM;
    m.omur--;

    iz(c, m);

    if (m.y < 64 || m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```yanlis
var CEKIM = 0.04;

function ates(c, p)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        m = { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, hiz: { x: yon.x, y: yon.y, z: yon.z }, omur: 60 };

    ilerle(c, m);
}

function ilerle(c, m)
{
    m.x += m.hiz.x;
    m.y += m.hiz.y;
    m.z += m.hiz.z;

    m.hiz.y -= CEKIM;
    m.omur--;

    iz(c, m);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m); });
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}
```

```ipucu
`m.y -= CEKIM` da topu alçaltır ama hep aynı hızla, eğik bir çizgi gibi. Yay için eksiyi hıza uygula: `m.hiz.y -= CEKIM;`
```

```denetim
dene("Gittikçe hızlı düşüyor", function (d) { d.calistir(); d.bekle(60); var l = d.iz("flame"), a = l[1][1] - l[2][1], b = l[7][1] - l[8][1]; d.olsun(l[0][1] - l[8][1] > 0.3, "Top düşmüyor: 9 adım sonra yalnız " + (l[0][1] - l[8][1]).toFixed(2) + " blok alçaldı."); d.olsun(b > a + 0.05, "Top hep aynı hızla alçalıyor (" + a.toFixed(2) + ", sonra " + b.toFixed(2) + "). Eksi, konuma değil hıza uygulanmalı."); });
dene("Yerde bitiyor", function (d) { d.calistir(); d.bekle(80); var l = d.iz("flame"), y = Math.min.apply(null, l.map(function (a) { return a[1]; })); d.olsun(y > 62.6, "Top yerin içine girdi, y " + y.toFixed(1) + " noktasına kadar indi."); d.olsun(d.iz("largesmoke").length === 1, "Top yere değince son(c, m) bir kez çalışmalı."); });
dene("Yukarı atınca önce çıkıyor, sonra iniyor", function (d) { d.ben.pitch = -40; d.calistir(); d.bekle(70); var l = d.iz("flame").map(function (a) { return a[1]; }), t = l.indexOf(Math.max.apply(null, l)); d.olsun(t > 3 && t < l.length - 4, "Yukarı atılan top yükselip sonra inmeliydi."); });
```

## Kendi oyununda yap
Ateş topunu kendi dünyanda gerçek bir eşyaya bağla.

```liste
- `atestopu` adında bir script aç, **Ateş topu** adımındaki kodunu yapıştır, kaydet :: Panel `=` tuşuyla açılır, **Scriptler** bölümü. Kaydetmek `CTRL + S`.
- Bir alaz çubuğunu eline al, `END` tuşuyla scriptli eşya yap, sağ tıkına `atestopu` scriptini bağla :: Havaya sağ tık ve bloğa sağ tık ayrı kutulardır, ikisine de ekle.
- Düz, yukarı ve çapraz ateş et :: Top gözünün önünde belirip baktığın yöne gitmeli. Dibinde çıkıyorsa `getEyeHeight()` eksiktir.
- `F5` ile arkadan izle, sonra uzaktan bir arkadaşına baktır :: `spawnParticles` içindeki `true`, uzaktakilerin de görmesini sağlar.
- Hızı 2 yap ve ince bir duvara at :: Henüz duvarı tanımıyor, içinden geçer. Bunu iki ders sonra çözeceksin.
```

## Son

- Mermi bir kayıttır: konum, yön ya da hız, ömür. Her tick bir adım atar ve kendini yeniden kurar.
- Tepede tek kutu değil, her atışa kendi kaydı.
- Tickte bir bloktan çok gidiyorsa yolu parçala ve her parçada bak.
- Yerçekimi hızdan eksilir, konumdan değil.

Topun güzel uçuyor ama zombinin içinden geçip gidiyor. Sıradaki derste kime değdiğini anlayacak ve canını yakacak.
