# havalinis.js — fx() (satır 31)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------------
function fx(world, name, x, y, z, n, dx, dy, dz, sp) {
    try {
        var t = mappet.getParticleType(name);
        if (t !== null) world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, sp);
    } catch (e) {}
}
```
