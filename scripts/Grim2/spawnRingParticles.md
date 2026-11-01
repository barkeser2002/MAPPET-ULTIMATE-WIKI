# Grim2.js — spawnRingParticles() (satır 443)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnRingParticles(world, cx, cy, cz, radius) {
    var type = mappet.getParticleType("endRod");
    if (!type) return;

    world.spawnParticles(type, false, cx, cy + 1, cz, 18, radius * 0.35, radius * 0.18, radius * 0.35, 0.05);
}
```
