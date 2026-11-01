# Hector_Tudors.js — dist3() (satır 431)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

```javascript
function dist3(ax, ay, az, bx, by, bz) {
    var dx = ax - bx, dy = ay - by, dz = az - bz;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```
