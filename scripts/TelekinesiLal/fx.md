# TelekinesiLal.js — fx() (satır 682)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(w, name, x, y, z, count, dx, dy, dz, speed) {
    try {
        var t = mappet.getParticleType(name);
        if (t) w.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
    } catch (e) {}
}
```
