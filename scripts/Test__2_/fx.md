# Test (2).js — fx() (satır 726)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(w, name, x, y, z, count, dx, dy, dz, speed) {
    var t = mappet.getParticleType(name);
    if (t) w.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
}
```
