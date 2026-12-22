# cekim_kuyusu.js — spawnParticle() (satır 75)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnParticle(world, name, x, y, z, count, dx, dy, dz, speed)
{
    var type = getParticle(name);

    if (type)
    {
        world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }
}
```
