# Mayintarlasi.js — stringToGrid() (satır 94)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function stringToGrid(s) {
    var grid = [];
    var rows = s.split(";");
    for (var r = 0; r < ROWS; r++) {
        grid[r] = [];
        var cells = rows[r].split(",");
        for (var c = 0; c < COLS; c++) {
            var d = cells[c];
            grid[r][c] = {
                mine: d.charAt(0) === "1",
                open: d.charAt(1) === "1",
                flag: d.charAt(2) === "1",
                count: parseInt(d.charAt(3))
            };
        }
    }
    return grid;
}
```
