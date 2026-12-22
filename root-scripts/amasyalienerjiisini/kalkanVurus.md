# amasyalienerjiisini.js — kalkanVurus() (satır 970)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanVurus(w, p, x, y, z, R, ayar)
{
    var col = RENKLER[ayar.col].c;
    var pos = p.getPosition();
    var dx = x - pos.x, dz = z - pos.z;
    var l = Math.sqrt(dx * dx + dz * dz) || 1;
    var bx = pos.x + dx / l * R, bz = pos.z + dz / l * R;

    par(w, "crit", bx, y, bz, 14, 0.3, 0.4, 0.3, 0.4);

    for (var i = 0; i < 18; i++) toz(w, bx + rnd(-0.6, 0.6), y + rnd(-0.6, 0.6), bz + rnd(-0.6, 0.6), i % 3 === 0 ? [1, 1, 1] : col);

    ses(w, "minecraft:block.anvil.land", x, y, z, 0.5, 1.8);
    ses(w, "minecraft:entity.firework.twinkle", x, y, z, 0.7, 1.5);
}
```
