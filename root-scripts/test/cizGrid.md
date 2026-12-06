# test.js — cizGrid() (satır 1923)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  CIZIM
// =====================================================================
function cizGrid(G, grid, x, y, cell) {
    for (var gy = 0; gy < grid.length; gy++) {
        for (var gx = 0; gx < grid[gy].length; gx++) {
            G.rect(x + gx * cell, y + gy * cell, cell, cell, grid[gy][gx]);
        }
    }
}
```
