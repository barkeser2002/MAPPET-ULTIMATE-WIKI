# Mayintarlasi.js — floodOpen() (satır 114)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function floodOpen(grid, r, c) {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
    var cell = grid[r][c];
    if (cell.open || cell.flag || cell.mine) return;
    cell.open = true;
    if (cell.count === 0) {
        for (var dr = -1; dr <= 1; dr++) {
            for (var dc = -1; dc <= 1; dc++) {
                if (dr !== 0 || dc !== 0) floodOpen(grid, r + dr, c + dc);
            }
        }
    }
}
```
