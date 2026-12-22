# Bakılan yöne atıl
slug: bakilan-yon
seviye: orta
bolum: Yön ve varlıklar
sure: 5
simge: arrow
ozet: Oyuncunun baktığı yönü üç sayıya çevir; atılma, ışınlanma ve nişan hep bununla.
hedef: Oyuncuyu nereye bakıyorsa oraya fırlatacak, birkaç blok önündeki noktayı bulacaksın.

`p.setMotion(0, 1, 0)` herkesi yukarı fırlatır. "İleri" fırlatmak için ise ileri neresi, bilmen gerekir. Oyuncu iki açıyla bakar:

- **yaw**: sağa sola dönüş. 0 güney, 90 batı, 180 kuzey, -90 doğu.
- **pitch**: yukarı aşağı. 0 düz, **-90 dimdik yukarı**, 90 dimdik aşağı.

Açıları sen hesaplamayacaksın. `p.getLook()` onları **bakış oku**na çevirir: `x`, `y`, `z` değerleri olan, boyu hep 1 olan bir ok. "Bir blok ileri gitmek için x'e ne kadar, y'ye ne kadar, z'ye ne kadar eklemeli?" sorusunun cevabı.

## İleri atıl
ortam: {"yaw": 0, "yon": true, "tetik": "sagtik", "elde": "feather", "kontrol": ["yaw"]}
bravo: Aynı script her yöne çalışıyor. Yönü değiştirip bir daha dene.

Ok 1 blokluk. Hız istediğin kadarını almak için onu bir sayıyla **çarparsın**: 2 ile çarpılan ok iki kat hızlı iter. Sarı ok oyuncunun baktığı yönü gösterir.

```gorev
Oyuncu her zaman güneye fırlıyor. `getLook()` ile **baktığı yöne** fırlasın: x için `yon.x * HIZ`, z için `yon.z * HIZ`. Yukarı itiş 0.3 kalsın.
```

```baslangic
var HIZ = 1.5;

function main(c)
{
    var p = c.getSubject();

    p.setMotion(0, 0.3, HIZ);
}
```

```cozum
var HIZ = 1.5;

function main(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    p.setMotion(yon.x * HIZ, 0.3, yon.z * HIZ);
}
```

```ipucu
Önce oku al: `var yon = p.getLook();` Parantezsiz okunur: `yon.x`
```

```denetim
dene("Güneye bakınca güneye", function (d) { d.calistir(); d.olsun(d.ben.vz > 1.4 && Math.abs(d.ben.vx) < 0.01, "yaw 0 iken itiş x: " + d.ben.vx.toFixed(2) + ", z: " + d.ben.vz.toFixed(2) + ". z 1.5 olmalıydı."); }, { yaw: 0 });
dene("Doğuya bakınca doğuya", function (d) { d.calistir(); d.olsun(d.ben.vx > 1.4 && Math.abs(d.ben.vz) < 0.01, "yaw -90 iken itiş x: " + d.ben.vx.toFixed(2) + ", z: " + d.ben.vz.toFixed(2) + ". x 1.5 olmalıydı."); }, { yaw: -90 });
dene("Çapraz bakınca çapraz", function (d) { d.calistir(); d.olsun(d.ben.vx < -1 && d.ben.vz > 1, "yaw 45 iken hem batıya hem güneye gitmeli. İtiş x: " + d.ben.vx.toFixed(2) + ", z: " + d.ben.vz.toFixed(2)); }, { yaw: 45 });
```

## Yukarı bakınca yukarı
ortam: {"yaw": -45, "pitch": -45, "yon": true, "tetik": "sagtik", "elde": "feather", "kontrol": ["yaw", "pitch"]}
bravo: Gökyüzüne bakınca yükseliyor, yere bakınca yere çakılmıyor.

Okun `y` değeri de var: yukarı bakınca artı, aşağı bakınca eksi. Onu da kullanırsan oyuncu baktığı yere **uçar**. Ama yere bakan oyuncu yere çarpmasın: itiş en az 0.1 olsun.

`Math.max(a, b)` ikisinden **büyüğünü** verir. "En az şu kadar olsun" demenin kısa yolu budur.

```gorev
Yukarı itiş `yon.y * HIZ` olsun ama 0.1'in altına inmesin.
```

```baslangic
var HIZ = 1.5;

function main(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    p.setMotion(yon.x * HIZ, 0.3, yon.z * HIZ);
}
```

```cozum
var HIZ = 1.5;

function main(c)
{
    var p = c.getSubject(),
        yon = p.getLook(),
        yukari = Math.max(0.1, yon.y * HIZ);

    p.setMotion(yon.x * HIZ, yukari, yon.z * HIZ);
}
```

```yanlis
var HIZ = 1.5;

function main(c)
{
    var p = c.getSubject(),
        yon = p.getLook();

    p.setMotion(yon.x * HIZ, yon.y * HIZ, yon.z * HIZ);
}
```

```ipucu
`Math.max(0.1, yon.y * HIZ)` yere bakarken 0.1, yukarı bakarken gerçek değeri verir.
```

```denetim
dene("Yukarı bakınca yükseliyor", function (d) { d.calistir(); d.olsun(d.ben.vy > 1, "45 derece yukarı bakarken yukarı itiş " + d.ben.vy.toFixed(2) + " oldu, 1.06 olmalıydı."); }, { pitch: -45 });
dene("Yere bakınca çakılmıyor", function (d) { d.calistir(); d.olsun(Math.abs(d.ben.vy - 0.1) < 0.001, "Yere bakarken yukarı itiş " + d.ben.vy.toFixed(2) + " oldu, 0.1 olmalıydı."); }, { pitch: 60 });
dene("İleri itiş duruyor", function (d) { d.calistir(); d.olsun(d.ben.vz > 1.4, "Düz bakarken ileri itiş " + d.ben.vz.toFixed(2) + " oldu, 1.5 olmalıydı."); }, { pitch: 0, yaw: 0 });
dene("Çapraz bakınca iki yöne de itiyor", function (d) {
  d.calistir(); d.olsun(Math.abs(d.ben.vx - 1.061) < 0.01 && Math.abs(d.ben.vz - 1.061) < 0.01, "Güneydoğuya bakarken x itişi " + Number(d.ben.vx).toFixed(2) + ", z itişi " + Number(d.ben.vz).toFixed(2) + " oldu; ikisi de 1.06 olmalıydı. x ve z satırları aynı kalsın: yon.x * HIZ, yon.z * HIZ");
}, { pitch: 0, yaw: -45 });
```

## Beş blok ötesi
ortam: {"yaw": -90, "yon": true, "kontrol": ["yaw"]}
bravo: "Nereden + yön × uzaklık" her merminin, her ışınlanmanın formülüdür.

Ok bir konum değil, bir **yöndür**. Konum bulmak için başlangıç noktasına eklersin:

```javascript
var x = pos.x + yon.x * 5;     // 5 blok ilerideki x
```

Göz ayaktan 1,62 blok yukarıdadır (`p.getEyeHeight()`). Bakış gözden çıkar, ayaktan değil.

```gorev
Oyuncunun gözünden, baktığı yönde `UZAK` blok ilerideki noktaya bir alev parçacığı koy.
```

```baslangic
var UZAK = 5;

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        yon = p.getLook();

    var x = pos.x,
        y = pos.y + p.getEyeHeight(),
        z = pos.z;

    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, x, y, z, 10, 0.05, 0.05, 0.05, 0.01);
}
```

```cozum
var UZAK = 5;

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        yon = p.getLook();

    var x = pos.x + yon.x * UZAK,
        y = pos.y + p.getEyeHeight() + yon.y * UZAK,
        z = pos.z + yon.z * UZAK;

    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, x, y, z, 10, 0.05, 0.05, 0.05, 0.01);
}
```

```ipucu
Üç satırın üçüne de aynı parça eklenir: `+ yon.x * UZAK`, `+ yon.y * UZAK`, `+ yon.z * UZAK`
```

```denetim
dene("Alev 5 blok ileride", function (d) {
  d.calistir(); var e = d.olay("parcacik")[0]; d.olsun(e, "Parçacık çıkmadı.");
  d.olsun(Math.abs(e.x - 5.5) < 0.01 && Math.abs(e.z - 0.5) < 0.01, "Doğuya bakan oyuncunun 5 blok ötesi x: 5.5, z: 0.5; alev x: " + e.x.toFixed(1) + ", z: " + e.z.toFixed(1) + " noktasında.");
}, { yaw: -90 });
dene("Yukarı bakınca yukarıda", function (d) {
  d.calistir(); var e = d.olay("parcacik")[0]; d.olsun(e, "Parçacık çıkmadı.");
  d.olsun(Math.abs(e.y - 70.62) < 0.01, "Dimdik yukarı bakarken alev y: " + e.y.toFixed(2) + " noktasında, 64 + 1.62 + 5 = 70.62 olmalı.");
}, { pitch: -90 });
dene("Başka yerden, başka yöne bakarken de 5 blok ileride", function (d) {
  d.isinla(3.5, -2.5); d.calistir(); var e = d.olay("parcacik")[0]; d.olsun(e, "Parçacık çıkmadı.");
  d.olsun(Math.abs(e.x - 3.5) < 0.01 && Math.abs(e.z - 2.5) < 0.01, "Oyuncu x: 3.5, z: -2.5 noktasında güneye bakıyor; alev x: 3.5, z: 2.5 yerine x: " + Number(e.x).toFixed(1) + ", z: " + Number(e.z).toFixed(1) + " noktasında. Üçünde de kalıp aynı: konum + yön * UZAK");
}, { yaw: 0 });
```

## Son

- `getLook()` boyu 1 olan bir yön okudur.
- İtmek için: `yon.x * HIZ`. Yer bulmak için: `pos.x + yon.x * UZAK`.
- `Math.max` alt sınır, `Math.min` üst sınır koyar.

Bu derste oku bir kez kullandın. Zor seviyede aynı oku her tick biraz ilerletip **mermi** yapacaksın. Açı hesabını merak edersen: [matematik ve yön](kopya-kagidi/matematik-ve-yon.md).
