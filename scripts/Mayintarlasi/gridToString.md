# Mayintarlasi.js — gridToString() (satır 78)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function gridToString(grid) {
    var s = "";
    for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
            var cell = grid[r][c];
            s += (cell.mine ? "1" : "0");
            s += (cell.open ? "1" : "0");
            s += (cell.flag ? "1" : "0");
            s += cell.count;
            if (c < COLS - 1) s += ",";
        }
        if (r < ROWS - 1) s += ";";
    }
    return s;
}
```
