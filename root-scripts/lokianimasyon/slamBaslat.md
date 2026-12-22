# lokianimasyon.js — slamBaslat() (satır 1207)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sihirli ini\u015fi ba\u015flat\u0131r: halka, ses, hafif kamera sars\u0131nt\u0131s\u0131 ve kopya plan\u0131
function slamBaslat(c, p, d)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    d.slamKalan = SLAM_TICK;
    d.sars = 5;
    d.halkaBas = d.t;
    d.halkaX = x;
    d.halkaY = y;
    d.halkaZ = z;
    d.kopyalar = [];

    var a0 = Math.random() * 6.2832;

    for (var i = 0; i < KOPYA_ADET; i++)
    {
        var a = a0 + i * 6.2832 / Math.max(1, KOPYA_ADET);

        d.kopyalar.push({
            t: d.t + KOPYA_GECIKME + i * KOPYA_ARALIK,
            x: x + Math.cos(a) * KOPYA_YARICAP,
            y: y,
            z: z + Math.sin(a) * KOPYA_YARICAP,
            yapildi: false,
            bitti: false
        });
    }

    ses(world, "entity.endermen.teleport", x, y, z, 0.8, 0.8);
    ses(world, "entity.player.big_fall", x, y, z, 0.7, 1.0);
    par(world, "happyVillager", x, y + 0.5, z, 24, 1.2, 0.3, 1.2, 0.3);
    par(world, "fireworksSpark", x, y + 0.4, z, 24, 1.0, 0.3, 1.0, 0.2);
    par(world, "portal", x, y + 0.8, z, 30, 0.8, 0.8, 0.8, 0.8);
}
```
