# HologramMenu.js — spawnFx() (satır 22)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed)
{
    var t = mappet.getParticleType(name);
    if (t) world.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
}
```
