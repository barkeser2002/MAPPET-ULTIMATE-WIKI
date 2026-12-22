# ezo4.js — yesilHalka() (satır 69)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilHalka(w, cx, cy, cz, r, n, j) {
    for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2;
        yesil(w, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 2, j);
    }
}
```
