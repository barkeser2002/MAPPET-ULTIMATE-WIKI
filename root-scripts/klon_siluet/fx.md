# klon_siluet.js — fx() (satır 798)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(world, name, x, y, z, count, dx, dy, dz, speed)
{
    try
    {
        var type = mappet.getParticleType(name);
        if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }
    catch (e) {}
}
```
