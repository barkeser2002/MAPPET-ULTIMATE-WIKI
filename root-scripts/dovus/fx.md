# dovus.js — fx() (satır 75)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(w, n, x, y, z, c, dx, dy, dz, s) {
    if (!w) return;
    try { var t = mappet.getParticleType(n); if (t) w.spawnParticles(t, true, x, y, z, c, dx, dy, dz, s); } catch (e) {}
}
```
