# dovus.js — halkaDik() (satır 101)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function halkaDik(w, n, cx, cy, cz, r, adet, nx, nz) {
    var l = Math.sqrt(nx * nx + nz * nz) || 1, rx = -nz / l, rz = nx / l;
    for (var i = 0; i < adet; i++) {
        var a = i * 6.2832 / adet;
        fx(w, n, cx + rx * Math.cos(a) * r, cy + Math.sin(a) * r, cz + rz * Math.cos(a) * r, 1, 0, 0, 0, 0);
    }
}
```
