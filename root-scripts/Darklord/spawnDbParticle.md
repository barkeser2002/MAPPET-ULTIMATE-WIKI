# Darklord.js — spawnDbParticle() (satır 3397)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnDbParticle(world, name, x, y, z, count, dx, dy, dz, speed)
{
    try
    {
        var type = mappet.getParticleType(name);
        if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }
    catch (e) {}
}
```
