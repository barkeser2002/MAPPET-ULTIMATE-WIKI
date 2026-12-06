# npcherobrinewhitegoku.js — gap() (satır 360)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function gap(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;
    return dx * dx + dy * dy + dz * dz;
}
```
