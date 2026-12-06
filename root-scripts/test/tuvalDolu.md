# test.js — tuvalDolu() (satır 2373)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function tuvalDolu(grid) {
    if (!grid || !grid.length) return false;
    for (var y = 0; y < grid.length; y++) {
        for (var x = 0; x < grid[y].length; x++) {
            if (grid[y][x] !== 0xffffffff) return true;
        }
    }
    return false;
}
```
