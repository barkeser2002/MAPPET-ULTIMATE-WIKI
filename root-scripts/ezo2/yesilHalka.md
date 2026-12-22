# ezo2.js — yesilHalka() (satır 60)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilHalka(w, cx, cy, cz, r, n, j) {
    for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2;
        yesil(w, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 2, j);
    }
}
```
