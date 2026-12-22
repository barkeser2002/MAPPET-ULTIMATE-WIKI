# IstanbulBeyefendisi.js — slamBaslat() (satır 1112)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Selami baslatir: ince halka ve yumusak ses
function slamBaslat(c, p, d)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    d.slamKalan = SLAM_TICK;
    d.halkaBas = d.t;
    d.halkaX = x;
    d.halkaY = y;
    d.halkaZ = z;

    ses(world, "entity.experience_orb.pickup", x, y, z, 0.4, 1.3);
    ses(world, "block.cloth.step", x, y, z, 0.5, 0.9);
    par(world, "cloud", x, y + 0.2, z, 12, 0.5, 0.05, 0.5, 0.02);
}
```
