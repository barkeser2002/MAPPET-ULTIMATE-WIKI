# codemanbilgisayar.js — cizDaglar() (satır 1443)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizDaglar(L, W, H, renk, oran, tohum) {
    var x = 0, k = 0;
    while (x < W) {
        var w = 8;
        var h = R(H * (1 - oran) * (0.55 + 0.45 * Math.sin(x / W * 9 + tohum) * Math.cos(x / W * 4 + tohum * 0.3) + srand(k + tohum) * 0.15));
        if (h < 2) h = 2;
        L.r(x, H - h, w, h, renk);
        x += w; k++;
    }
}
```
