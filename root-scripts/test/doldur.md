# test.js — doldur() (satır 1954)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function doldur(grid, px, py, renk) {
    var eski = grid[py][px];
    if (eski === renk) return;
    var kuyruk = [[px, py]];
    var guard = 0;
    while (kuyruk.length && guard < 5000) {
        guard++;
        var c = kuyruk.shift();
        var x = c[0], y = c[1];
        if (x < 0 || x >= CONFIG.tuvalW || y < 0 || y >= CONFIG.tuvalH) continue;
        if (grid[y][x] !== eski) continue;
        grid[y][x] = renk;
        kuyruk.push([x + 1, y]);
        kuyruk.push([x - 1, y]);
        kuyruk.push([x, y + 1]);
        kuyruk.push([x, y - 1]);
    }
}
```
