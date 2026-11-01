# bariskeser_skills.js — fx() (satır 396)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function fx(w, name, x, y, z, n, dx, dy, dz, sp) {
    var t = mappet.getParticleType(name);
    if (t) w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, sp);
}
```
