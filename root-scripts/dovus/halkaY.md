# dovus.js — halkaY() (satır 98)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function halkaY(w, n, cx, cy, cz, r, adet, a0) {
    for (var i = 0; i < adet; i++) { var a = a0 + i * 6.2832 / adet; fx(w, n, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 1, 0, 0, 0, 0); }
}
```
