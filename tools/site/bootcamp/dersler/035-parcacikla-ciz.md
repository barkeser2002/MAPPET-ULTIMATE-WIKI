# Parçacıkla çiz
slug: parcacikla-ciz
seviye: orta
bolum: His ve geri bildirim
sure: 5
simge: blaze_rod
ozet: Çizgi, halka ve sarmal. Üç şekil, üç kısa formül, sonsuz efekt.
hedef: Parçacıkları noktalara dizip çizgi, halka ve sarmal çizeceksin.

Oyuncu hasarı sayıyla değil **gözüyle** anlar. Aynı 5 hasar, düz bir vuruşla sıradan, bir alev halkasıyla unutulmazdır. Üstelik efekt çizmek için resim yapmayı bilmen gerekmez: şekil dediğin şey **noktaların yeridir**.

Bir nokta koyan emir uzun görünür ama hep aynıdır:

```javascript
w.spawnParticles(alev, true, x, y, z, 1, 0, 0, 0, 0);
```

- `alev`: `mappet.getParticleType("flame")`
- `true`: uzaktan da görünsün
- `x, y, z`: nerede
- `1`: kaç tane
- `0, 0, 0`: çevreye ne kadar saçılsın
- son `0`: hız

Şekil çizerken saçılma ve hız **0** olur, yoksa noktalar dağılır.

## Çizgi
bravo: t 0'dan 1'e giderken nokta baştan sona yürüdü. Her ışın böyle çizilir.

İki nokta arasında çizgi çekmek "yolun yüzde kaçındayım" sorusudur. Buna `t` diyelim: 0 başlangıç, 1 bitiş, 0.5 tam orta.

```javascript
var x = a.x + (b.x - a.x) * t;
```

"Baştan başla, aradaki farkın t kadarını ekle."

```gorev
`a` noktasından `b` noktasına 20 adımda çizgi çek. Şu an bütün parçacıklar `a` noktasında.
```

```baslangic
var ADIM = 20;

function cizgi(w, a, b)
{
    var alev = mappet.getParticleType("flame");

    for (var i = 0; i <= ADIM; i++)
    {
        var t = i / ADIM;

        w.spawnParticles(alev, true, a.x, a.y, a.z, 1, 0, 0, 0, 0);
    }
}

function main(c)
{
    var pos = c.getSubject().getPosition();

    cizgi(c.getWorld(), { x: pos.x - 3, y: pos.y + 1, z: pos.z + 2 }, { x: pos.x + 3, y: pos.y + 3, z: pos.z + 2 });
}
```

```cozum
var ADIM = 20;

function cizgi(w, a, b)
{
    var alev = mappet.getParticleType("flame");

    for (var i = 0; i <= ADIM; i++)
    {
        var t = i / ADIM;

        w.spawnParticles(alev, true, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t, 1, 0, 0, 0, 0);
    }
}

function main(c)
{
    var pos = c.getSubject().getPosition();

    cizgi(c.getWorld(), { x: pos.x - 3, y: pos.y + 1, z: pos.z + 2 }, { x: pos.x + 3, y: pos.y + 3, z: pos.z + 2 });
}
```

```ipucu
Üç koordinata da aynı kalıp: `a.x + (b.x - a.x) * t`, sonra y, sonra z.
```

```denetim
dene("Baş ve son doğru yerde", function (d) {
  d.fonk("cizgi", d.ortam.dunya, { x: 0, y: 65, z: 0 }, { x: 10, y: 70, z: -5 }); var l = d.olay("parcacik"), s = l[l.length - 1];
  d.olsun(l.length > 10, l.length + " parçacık çıktı."); d.olsun(l[0].x === 0 && l[0].y === 65, "İlk parçacık a noktasında değil.");
  d.olsun(Math.abs(s.x - 10) < 0.01 && Math.abs(s.y - 70) < 0.01 && Math.abs(s.z + 5) < 0.01, "Son parçacık (" + [s.x, s.y, s.z].map(function (n) { return n.toFixed(1); }).join(", ") + ") noktasında, (10, 70, -5) olmalı.");
});
dene("Noktalar eşit aralıklı", function (d) {
  d.fonk("cizgi", d.ortam.dunya, { x: 0, y: 65, z: 0 }, { x: 10, y: 65, z: 0 }); var l = d.olay("parcacik"), o = l[Math.floor(l.length / 2)];
  d.olsun(Math.abs(o.x - 5) < 0.3, "Ortadaki parçacık x: " + o.x.toFixed(1) + " noktasında, 5 olmalı.");
});
dene("Başlangıç sıfır değilken de doğru", function (d) {
  d.fonk("cizgi", d.ortam.dunya, { x: 2, y: 66, z: 3 }, { x: 8, y: 68, z: -1 }); var l = d.olay("parcacik"), y = function (e) { return e ? [e.x, e.y, e.z].map(function (n) { return Number(n).toFixed(1); }).join(", ") : "yok"; };
  d.olsun(y(l[0]) === "2.0, 66.0, 3.0", "a noktası (2, 66, 3) iken ilk parçacık (" + y(l[0]) + ") noktasında. Kalıp a.x + ile başlamalı.");
  d.olsun(y(l[l.length - 1]) === "8.0, 68.0, -1.0", "b noktası (8, 68, -1) iken son parçacık (" + y(l[l.length - 1]) + ") noktasında. Fark: b eksi a.");
  d.olsun(y(l[Math.floor(l.length / 2)]) === "5.0, 67.0, 1.0", "Ortadaki parçacık (" + y(l[Math.floor(l.length / 2)]) + ") noktasında, (5, 67, 1) olmalı.");
});
```

## Halka
ortam: {"tetik": "sagtik", "elde": "blaze_rod", "gorus": 1}
bravo: cos x'i, sin z'yi verdi. Açı döndükçe nokta çemberde yürüdü.

Çember çizmek için saat düşün: akrep döndükçe ucu bir halka çizer. Ucun yerini iki hazır hesap verir:

```javascript
var x = merkez.x + Math.cos(aci) * YARICAP;
var z = merkez.z + Math.sin(aci) * YARICAP;
```

Açı burada derece değil **radyan**dır: tam tur 360 değil `Math.PI * 2` (yaklaşık 6,28). 36 noktalı halkada her nokta turun otuz altıda biri kadar döner.

```gorev
Oyuncunun ayağının çevresine 36 noktalı, 2 blok yarıçaplı bir halka çiz.
```

```baslangic
var YARICAP = 2,
    NOKTA = 36;

function halka(w, merkez)
{
    var alev = mappet.getParticleType("flame");

    for (var i = 0; i < NOKTA; i++)
    {
        var aci = i;

        var x = merkez.x,
            z = merkez.z;

        w.spawnParticles(alev, true, x, merkez.y + 0.1, z, 1, 0, 0, 0, 0);
    }
}

function main(c)
{
    halka(c.getWorld(), c.getSubject().getPosition());
}
```

```cozum
var YARICAP = 2,
    NOKTA = 36;

function halka(w, merkez)
{
    var alev = mappet.getParticleType("flame");

    for (var i = 0; i < NOKTA; i++)
    {
        var aci = Math.PI * 2 * i / NOKTA;

        var x = merkez.x + Math.cos(aci) * YARICAP,
            z = merkez.z + Math.sin(aci) * YARICAP;

        w.spawnParticles(alev, true, x, merkez.y + 0.1, z, 1, 0, 0, 0, 0);
    }
}

function main(c)
{
    halka(c.getWorld(), c.getSubject().getPosition());
}
```

```ipucu
Açı: tam turun i'de NOKTA kadarı. `Math.PI * 2 * i / NOKTA`
```

```ipucu
x'e `Math.cos(aci) * YARICAP`, z'ye `Math.sin(aci) * YARICAP` eklenir.
```

```denetim
dene("Bütün noktalar 2 blok uzakta", function (d) {
  d.calistir(); var l = d.olay("parcacik"); d.olsun(l.length === 36, l.length + " parçacık çıktı, 36 olmalı.");
  l.forEach(function (e) { var u = Math.hypot(e.x - 0.5, e.z - 0.5); d.olsun(Math.abs(u - 2) < 0.01, "Bir nokta merkeze " + u.toFixed(2) + " blok uzakta, hepsi 2 olmalı."); });
});
dene("Halka tam kapanıyor", function (d) {
  d.calistir(); var l = d.olay("parcacik"), q = {};
  l.forEach(function (e) { q[Math.round((Math.atan2(e.z - 0.5, e.x - 0.5) + Math.PI) / (Math.PI * 2) * 36) % 36] = 1; });
  d.olsun(Object.keys(q).length === 36, "Noktalar çemberin " + Object.keys(q).length + " yerinde toplanmış, 36 ayrı yerde olmalı. Tam tur Math.PI * 2'dir.");
});
```

## Yükselen sarmal
ortam: {"tetik": "sagtik", "elde": "blaze_rod", "gorus": 1}
bravo: Halkaya yükseklik eklendi, sarmal oldu. Zamana yayınca da canlandı.

Sarmal, dönerken **yükselen** halkadır: aynı formül, y de her adımda biraz artar. Bir de zamana yayarsan oyuncunun çevresinde yılan gibi tırmanır.

Geçen dersin döngüsü burada: her tick bir nokta. İçeriden kurarken `0` yazınca bir sonraki tick çalışır.

```gorev
Her adımda nokta 0.1 blok yükselsin ve açı `i * 0.4` olsun. 30 adım sonra dursun.
```

```baslangic
function sarmal(c, merkez, i)
{
    if (i >= 30) return;

    var aci = 0,
        x = merkez.x + Math.cos(aci) * 1.2,
        y = merkez.y,
        z = merkez.z + Math.sin(aci) * 1.2;

    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, x, y, z, 2, 0, 0, 0, 0);
}

function main(c)
{
    sarmal(c, c.getSubject().getPosition(), 0);
}
```

```cozum
function sarmal(c, merkez, i)
{
    if (i >= 30) return;

    var aci = i * 0.4,
        x = merkez.x + Math.cos(aci) * 1.2,
        y = merkez.y + i * 0.1,
        z = merkez.z + Math.sin(aci) * 1.2;

    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, x, y, z, 2, 0, 0, 0, 0);

    c.scheduleScript(0, function (c2)
    {
        sarmal(c2, merkez, i + 1);
    });
}

function main(c)
{
    sarmal(c, c.getSubject().getPosition(), 0);
}
```

```ipucu
`aci` ve `y` ikisi de `i`ye bağlı olacak: `i * 0.4` ve `merkez.y + i * 0.1`
```

```ipucu
Sonuna kendini kuran döngüyü ekle: `c.scheduleScript(0, function (c2) { sarmal(c2, merkez, i + 1); });`
```

```denetim
dene("Sarmal yükseliyor", function (d) {
  d.calistir(); d.bekle(60); var l = d.olay("parcacik"); d.olsun(l.length === 30, l.length + " adım çizildi, 30 olmalı.");
  d.olsun(Math.abs(l[29].y - 66.9) < 0.01, "Son nokta y: " + l[29].y.toFixed(1) + ", 64 + 2.9 = 66.9 olmalı.");
});
dene("Nokta dönüyor", function (d) { d.calistir(); d.bekle(60); var l = d.olay("parcacik"); d.olsun(l.length > 5 && Math.abs(l[4].x - l[0].x) > 0.5, "Noktalar üst üste biniyor, açı değişmiyor."); });
dene("Zamana yayılıyor", function (d) { d.calistir(); d.bekle(5); var n = d.olay("parcacik").length; d.olsun(n >= 2 && n < 12, "5 tickte " + n + " nokta çizildi. Her tick bir nokta olmalı."); });
dene("Açı her adımda 0.4", function (d) {
  d.calistir(); d.bekle(60); var l = d.olay("parcacik"), a = l.length > 5 ? Math.atan2(l[5].z - 0.5, l[5].x - 0.5) : 0;
  d.olsun(l.length > 5 && Math.abs(a - 2) < 0.02, "Beşinci adımda açı " + a.toFixed(2) + " oldu, 5 * 0.4 = 2 olmalıydı.");
});
```

## Son

- Çizgi: `a + (b - a) * t`
- Halka: `cos` ile x, `sin` ile z; tam tur `Math.PI * 2`
- Sarmal: halka artı yükseklik

Parçacık bedava değildir: her biri yakındaki oyunculara gönderilir. Bir efekt için 100 nokta bol bol yeter. Türlerin adları: [efekt adları](kopya-kagidi/efekt-adlari.md).
