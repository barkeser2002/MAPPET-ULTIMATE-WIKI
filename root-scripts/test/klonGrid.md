# test.js — klonGrid() (satır 805)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function klonGrid(grid) {
    var out = [];
    for (var y = 0; y < grid.length; y++) {
        var row = [];
        for (var x = 0; x < grid[y].length; x++) row.push(grid[y][x]);
        out.push(row);
    }
    return out;
}
```
