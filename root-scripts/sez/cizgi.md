# sez.js — cizgi() (satır 133)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizgi(w, x1, y1, z1, x2, y2, z2, adim, r, g, b) {
    var dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var k = Math.max(1, Math.min(40, Math.floor(L / adim)));
    for (var i = 0; i <= k; i++) { var f = i / k; toz(w, x1 + dx * f, y1 + dy * f, z1 + dz * f, r, g, b, 1); }
}
```
