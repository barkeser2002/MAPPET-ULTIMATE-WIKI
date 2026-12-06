# sekmeasasiwhiteezoic.js — sekmeParticles() (satır 192)

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekmeParticles(world, name, x, y, z, count, dx, dy, dz, speed) {
    var particle = mappet.getParticleType(name);
    if (!particle) return;

    world.spawnParticles(particle, false, x, y, z, count, dx, dy, dz, speed, 0);
}
```
