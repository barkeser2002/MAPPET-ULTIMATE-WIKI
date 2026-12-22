# lokipaket.js — inisEfekti() (satır 916)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yere inis anindaki efekt: toz halkasi, ses
function inisEfekti(p)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    ses(world, "entity.player.big_fall", x, y, z, 0.9, 0.8);
    ses(world, "entity.generic.explode", x, y, z, 0.25, 1.4);

    for (var j = 0; j < 16; j++)
    {
        var b = j * 0.3927;

        par(world, "smoke", x + Math.cos(b) * 0.4, y + 0.1, z + Math.sin(b) * 0.4, 2, Math.cos(b) * 0.25, 0.05, Math.sin(b) * 0.25, 0.08);
    }

    par(world, "crit", x, y + 0.2, z, 12, 0.5, 0.1, 0.5, 0.3);
}
```
