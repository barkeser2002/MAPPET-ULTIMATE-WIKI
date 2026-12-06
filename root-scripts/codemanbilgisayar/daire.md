# codemanbilgisayar.js — daire() (satır 1331)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function daire(L, cx, cy, r, c, adim) {
    adim = adim || 1;
    for (var yy = -r; yy < r; yy += adim) {
        var m = yy + adim / 2;
        var half = Math.sqrt(Math.max(0, r * r - m * m));
        if (half >= 0.5) L.r(cx - half, cy + yy, half * 2, adim, c);
    }
}
```
