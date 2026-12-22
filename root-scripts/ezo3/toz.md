# ezo3.js — toz() (satır 168)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function toz(w, x, y, z, col, n) {
    if (!CONFIG.efekt) return;

    try {
        var pt = mappet.getParticleType("reddust");

        if (!pt || !w) return;

        for (var i = 0; i < n; i++) {
            w.spawnParticles(
                pt, true,
                x, y, z,
                0,
                Math.max(col[0], 0.001),
                col[1],
                col[2],
                1.0
            );
        }
    } catch (e) {}
}
```
