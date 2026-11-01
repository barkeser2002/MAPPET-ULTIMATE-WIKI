# ezoic_radyasyon.js — spawnFx() (satır 61)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    var type = mappet.getParticleType(name);
    if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
}
```
