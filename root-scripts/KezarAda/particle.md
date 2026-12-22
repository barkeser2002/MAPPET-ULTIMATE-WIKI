# KezarAda.js — particle() (satır 603)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function particle(c, name, x, y, z, dx, dy, dz, speed, count)
{
    var world = null;
    try { world = c.getWorld(); } catch (e0) {}

    if (world)
    {
        try { world.spawnParticles(name, x, y, z, dx, dy, dz, speed, count); return true; } catch (e1) {}
        try { world.spawnParticles(name, x, y, z, dx, dy, dz, count, speed); return true; } catch (e2) {}
    }

    var cmd = "/particle " + name + " " + fmt(x) + " " + fmt(y) + " " + fmt(z) + " " + fmt(dx) + " " + fmt(dy) + " " + fmt(dz) + " " + fmt(speed) + " " + Math.max(1, Math.floor(count)) + " force";
    return runCommand(c, cmd);
}
```
