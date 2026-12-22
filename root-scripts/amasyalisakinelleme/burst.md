# amasyalisakinelleme.js — burst() (satır 1143)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function burst(w, type, x, y, z, n, dx, dy, dz, speed) {
    try {
        w.spawnParticles(ptype(type), true, x, y, z, n, dx, dy, dz, speed);
    } catch (ex) {
    }
}
```
