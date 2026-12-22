# ezo8.js — fx() (satır 119)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(w, n, x, y, z, c, dx, dy, dz, s) {
    if (!CONFIG.efekt) return;

    try {
        var t = mappet.getParticleType(n);

        if (t) {
            w.spawnParticles(
                t, true,
                x, y, z,
                c, dx, dy, dz, s
            );
        }
    } catch (e) {}
}
```
