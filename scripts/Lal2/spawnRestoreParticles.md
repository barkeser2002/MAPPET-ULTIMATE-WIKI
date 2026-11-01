# Lal2.js — spawnRestoreParticles() (satır 450)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnRestoreParticles(world, cx, cy, cz, radius) {
    var type = mappet.getParticleType("villagerHappy");
    if (!type) return;

    world.spawnParticles(type, false, cx, cy + 1, cz, 14, radius * 0.3, radius * 0.15, radius * 0.3, 0.04);
}
```
