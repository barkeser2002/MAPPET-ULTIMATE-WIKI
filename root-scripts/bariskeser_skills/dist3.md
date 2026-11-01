# bariskeser_skills.js — dist3() (satır 431)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function dist3(ax, ay, az, bx, by, bz) {
    var dx = ax - bx, dy = ay - by, dz = az - bz;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```
