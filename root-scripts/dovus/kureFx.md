# dovus.js — kureFx() (satır 108)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function kureFx(w, n, cx, cy, cz, r, adet) {
    for (var i = 0; i < adet; i++) {
        var u = rnd(-1, 1), a = rnd(0, 6.2832), s = Math.sqrt(1 - u * u);
        fx(w, n, cx + r * s * Math.cos(a), cy + r * u, cz + r * s * Math.sin(a), 1, 0, 0, 0, 0);
    }
}
```
