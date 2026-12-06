# test.js — cizMini() (satır 1931)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizMini(G, grid, x, y, w, h, cols, rows) {
    var cw = w / cols;
    var ch = h / rows;
    for (var gy = 0; gy < rows; gy++) {
        for (var gx = 0; gx < cols; gx++) {
            var sx = Math.floor(gx * grid[0].length / cols);
            var sy = Math.floor(gy * grid.length / rows);
            G.rect(x + gx * cw, y + gy * ch, cw + 1, ch + 1, grid[sy][sx]);
        }
    }
}
```
