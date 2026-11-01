# ezoic_viltrumite.js — spawnFx() (satır 44)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    try {
        var t = mappet.getParticleType(name);
        if (t) world.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
    } catch (e) {}
}
```
