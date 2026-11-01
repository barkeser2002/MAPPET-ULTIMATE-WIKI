# Mayintarlasi.js — handler() (satır 274)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
            if (!cell.open) {
                cell.flag = !cell.flag;
            }
        } else {
            // Hücre aç
            if (cell.flag || cell.open) return;

            if (cell.mine) {
                // BOOM
                cell.open = true;
                states.setString("state", "dead");
                states.setString("grid", gridToString(grid));
                drawGrid(uiContext, grid, true, false);
                drawStatus(uiContext, states, grid);
                return;
            }

            floodOpen(grid, row, col);

            if (checkWin(grid)) {
                states.setString("state", "win");
                states.setString("grid", gridToString(grid));
                drawGrid(uiContext, grid, false, true);
                drawStatus(uiContext, states, grid);
                return;
            }
        }

        states.setString("grid", gridToString(grid));
        drawGrid(uiContext, grid, false, false);
        drawStatus(uiContext, states, grid);
    }
}
```
