# dovus.js — toz() (satır 79)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function toz(w, x, y, z, r, g, b, n) {
    if (!w) return;
    try {
        var t = mappet.getParticleType("reddust");
        if (t) { for (var i = 0; i < n; i++) w.spawnParticles(t, true, x, y, z, 0, Math.max(r, 0.001), g, b, 1.0); }
    } catch (e) {}
}
```
