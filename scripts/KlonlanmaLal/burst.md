# KlonlanmaLal.js — burst() (satır 567)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function burst(world, x, y, z, index) {
    fx(world, "portal", x, y, z, 28, 0.28, 0.48, 0.28, 0.09);
    fx(world, "spellWitch", x, y, z, 18, 0.22, 0.36, 0.22, 0.025);
    fx(world, "smokeLarge", x, y - 0.15, z, 10, 0.18, 0.12, 0.18, 0.02);
    fx(world, "critMagic", x, y + 0.25, z, 8, 0.16, 0.18, 0.16, 0.025);
    world.playSound("minecraft:entity.endermen.teleport", x, y, z, 0.9, 0.82 + index * 0.06);
    world.playSound("minecraft:entity.evocation_illager.cast_spell", x, y, z, 0.75, 1.35 + index * 0.04);
}
```
