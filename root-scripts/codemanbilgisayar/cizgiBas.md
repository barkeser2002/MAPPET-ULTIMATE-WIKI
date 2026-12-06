# codemanbilgisayar.js — cizgiBas() (satır 2640)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizgiBas(dz, x0, y0, x1, y1, ri, boyut, ayna) {
    var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy, g = 0;
    while (g++ < 200) {
        fircaBas(dz, x0, y0, ri, boyut, ayna);
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x0 += sx; }
        if (e2 < dx) { err += dx; y0 += sy; }
    }
}
```
