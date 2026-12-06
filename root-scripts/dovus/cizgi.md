# dovus.js — cizgi() (satır 114)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizgi(w, n, x1, y1, z1, x2, y2, z2, adim) {
    var dx = x2 - x1, dy = y2 - y1, dz = z2 - z1, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var k = Math.max(1, Math.min(50, Math.floor(L / adim)));
    for (var i = 0; i <= k; i++) { var f = i / k; fx(w, n, x1 + dx * f, y1 + dy * f, z1 + dz * f, 1, 0, 0, 0, 0); }
}
```
