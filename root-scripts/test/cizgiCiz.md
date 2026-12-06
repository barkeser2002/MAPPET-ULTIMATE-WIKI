# test.js — cizgiCiz() (satır 1973)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizgiCiz(grid, x0, y0, x1, y1, renk, boyut) {
    var dx = Math.abs(x1 - x0);
    var dy = Math.abs(y1 - y0);
    var sx = x0 < x1 ? 1 : -1;
    var sy = y0 < y1 ? 1 : -1;
    var err = dx - dy;
    var guard = 0;
    while (guard < 200) {
        guard++;
        fircaBas(grid, x0, y0, renk, boyut);
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x0 += sx; }
        if (e2 < dx) { err += dx; y0 += sy; }
    }
}
```
