# Mayintarlasi.js — newGrid() (satır 43)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function newGrid() {
    var grid = [];
    for (var r = 0; r < ROWS; r++) {
        grid[r] = [];
        for (var c = 0; c < COLS; c++) {
            grid[r][c] = { mine: false, open: false, flag: false, count: 0 };
        }
    }
    // Mayın yerleştir
    var placed = 0;
    while (placed < MINES) {
        var rr = Math.floor(Math.random() * ROWS);
        var cc = Math.floor(Math.random() * COLS);
        if (!grid[rr][cc].mine) {
            grid[rr][cc].mine = true;
            placed++;
        }
    }
    // Komşu sayıları hesapla
    for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
            if (grid[r][c].mine) continue;
            var cnt = 0;
            for (var dr = -1; dr <= 1; dr++) {
                for (var dc = -1; dc <= 1; dc++) {
                    var nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc].mine) cnt++;
                }
            }
            grid[r][c].count = cnt;
        }
    }
    return grid;
}
```
