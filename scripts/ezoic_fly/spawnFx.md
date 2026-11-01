# ezoic_fly.js — spawnFx() (satır 445)

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    try {
        var t = mappet.getParticleType(name);
        if (t) world.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
    } catch (e) {}
}
```
