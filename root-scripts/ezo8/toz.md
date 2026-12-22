# ezo8.js — toz() (satır 135)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function toz(w, x, y, z, renk, adet) {
    if (!CONFIG.efekt) return;

    try {
        var pt = mappet.getParticleType("reddust");

        if (!pt) return;

        for (var i = 0; i < adet; i++) {
            w.spawnParticles(
                pt, true,
                x, y, z,
                0,
                Math.max(renk[0], 0.001),
                renk[1],
                renk[2],
                1.0
            );
        }
    } catch (e) {}
}
```
