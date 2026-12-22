# animasyonamasyali.js — slamBaslat() (satır 1117)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Çakılışı başlatır: şok dalgası, ses, kamera sarsıntısı ve şimşek planı
function slamBaslat(c, p, d)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    d.slamKalan = SLAM_TICK;
    d.sars = 10;
    d.halkaBas = d.t;
    d.halkaX = x;
    d.halkaY = y;
    d.halkaZ = z;
    d.simsekler = [];

    var a0 = Math.random() * 6.2832;

    for (var i = 0; i < SIMSEK_ADET; i++)
    {
        var a = a0 + i * 6.2832 / Math.max(1, SIMSEK_ADET);

        d.simsekler.push({
            t: d.t + SIMSEK_GECIKME + i * SIMSEK_ARALIK,
            x: x + Math.cos(a) * SIMSEK_YARICAP,
            y: y,
            z: z + Math.sin(a) * SIMSEK_YARICAP,
            yapildi: false
        });
    }

    ses(world, "entity.generic.explode", x, y, z, 1.0, 0.6);
    ses(world, "entity.player.big_fall", x, y, z, 1.0, 0.7);
    par(world, "explode", x, y + 0.3, z, 3, 0.8, 0.1, 0.8, 0.0);
    par(world, "smoke", x, y + 0.2, z, 16, 1.0, 0.1, 1.0, 0.05);
    par(world, "happyVillager", x, y + 0.5, z, 20, 1.2, 0.3, 1.2, 0.3);
}
```
