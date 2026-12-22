# amasyalisakinelleme.js — dust() (satır 1136)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sarı toz (reddust, sayı 0 = renk modu: 1.0 / 0.85 / 0.0)
function dust(w, x, y, z) {
    try {
        w.spawnParticles(ptype("reddust"), true, x, y, z, 0, 1.0, 0.85, 0.0, 1.0);
    } catch (ex) {
    }
}
```
