# Darklord.js — spawnRedDust() (satır 2970)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnRedDust(world, x, y, z, r, g, b, scale)
{
    try
    {
        var type = mappet.getParticleType("reddust");
        if (type) world.spawnParticles(type, true, x, y, z, 0, r, g, b, scale);
    }
    catch (e) {}
}
```
