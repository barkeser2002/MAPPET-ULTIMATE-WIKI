# ezo_kiskac.js — fx() (satır 75)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(w, n, x, y, z, c, dx, dy, dz, s) {
    try { var t = mappet.getParticleType(n); if (t) w.spawnParticles(t, true, x, y, z, c, dx, dy, dz, s); } catch (e) {}
}
```
