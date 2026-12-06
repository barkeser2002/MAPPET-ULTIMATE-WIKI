# codemanbilgisayar.js — tuvalCiz() (satır 2512)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// RLE ile tuval cizimi
function tuvalCiz(A, px, x, y, s, izgara) {
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    A.r(x - 1, y - 1, W * s + 2, H * s + 2, 0xff000000);
    for (var yy = 0; yy < H; yy++) {
        var xx = 0;
        while (xx < W) {
            var ch = px.charAt(yy * W + xx), bas = xx;
            while (xx < W && px.charAt(yy * W + xx) === ch) xx++;
            A.r(x + bas * s, y + yy * s, (xx - bas) * s, s, PALET[PALET_HARF.indexOf(ch)]);
        }
    }
    if (izgara && s >= 6) {
        for (var gx = 1; gx < W; gx++) A.r(x + gx * s, y, 1, H * s, gx % 8 === 0 ? 0x30000000 : 0x14000000);
        for (var gy = 1; gy < H; gy++) A.r(x, y + gy * s, W * s, 1, gy % 5 === 0 ? 0x30000000 : 0x14000000);
    }
}
```
