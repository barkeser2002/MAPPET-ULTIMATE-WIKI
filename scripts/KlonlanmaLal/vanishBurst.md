# KlonlanmaLal.js — vanishBurst() (satır 576)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function vanishBurst(world, x, y, z, index) {
    fx(world, "smokeLarge", x, y, z, 24, 0.28, 0.34, 0.28, 0.035);
    fx(world, "spellWitch", x, y, z, 12, 0.20, 0.25, 0.20, 0.02);
    fx(world, "portal", x, y, z, 12, 0.18, 0.28, 0.18, 0.06);
    world.playSound("minecraft:entity.endermen.teleport", x, y, z, 0.65, 0.55 + index * 0.04);
    world.playSound("minecraft:block.fire.extinguish", x, y, z, 0.45, 0.9);
}
```
