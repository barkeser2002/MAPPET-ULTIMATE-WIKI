# Mayintarlasi.js — countFlags() (satır 136)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function countFlags(grid) {
    var n = 0;
    for (var r = 0; r < ROWS; r++)
        for (var c = 0; c < COLS; c++)
            if (grid[r][c].flag) n++;
    return n;
}
```
