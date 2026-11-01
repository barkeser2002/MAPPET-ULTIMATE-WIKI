# Mayintarlasi.js — drawGrid() (satır 149)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](drawGrid-2.md)

```javascript
function drawGrid(uiContext, grid, gameOver, won) {
    var gfx = uiContext.get("board");
    gfx.removeAll();
    gfx.rect(0, 0, CW, CH, BG);

    var ox = 10, oy = 10;
    for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
            var cell = grid[r][c];
            var x = ox + c * CELL;
            var y = oy + r * CELL;

            if (cell.open) {
                if (cell.mine) {
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_MINE);
                    gfx.text("✸", x + CELL / 2, y + 4, TEXT, 0.5, 0.0);
                } else {
                    var bg = won ? CELL_WIN : CELL_OPEN;
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, bg);
                    if (cell.count > 0) {
                        gfx.text("" + cell.count, x + CELL / 2, y + 4, NUM_COLORS[cell.count], 0.5, 0.0);
                    }
                }
            } else if (cell.flag) {
                gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_HIDE);
                gfx.text("⚑", x + CELL / 2, y + 4, CELL_FLAG, 0.5, 0.0);
            } else {
                if (gameOver && cell.mine) {
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_MINE);
                    gfx.text("✸", x + CELL / 2, y + 4, TEXT, 0.5, 0.0);
                } else {
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_HIDE);
                }
            }
            // ince kenarlık
            gfx.rect(x, y, CELL, 1, LINE);
            gfx.rect(x, y, 1, CELL, LINE);
        }
    }
    // alt ve sağ kenarlıklar
    gfx.rect(ox, oy + ROWS * CELL, COLS * CELL, 1, LINE);
```
