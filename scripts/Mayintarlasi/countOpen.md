# Mayintarlasi.js — countOpen() (satır 128)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function countOpen(grid) {
    var n = 0;
    for (var r = 0; r < ROWS; r++)
        for (var c = 0; c < COLS; c++)
            if (grid[r][c].open) n++;
    return n;
}
```
