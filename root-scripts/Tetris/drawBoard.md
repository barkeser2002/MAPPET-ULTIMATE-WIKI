# Tetris.js — drawBoard() (satır 546)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 2: yerlesmis bloklar (sadece parca kilitlenince guncellenir)
function drawBoard(g, s)
{
    g.removeAll();

    for (var y = HID; y < NR; y++)
    {
        for (var x = 0; x < NC; x++)
        {
            var ch = cellAt(s, x, y);

            if (ch === "0") continue;

            cell(g, BX + x * CS, BY + (y - HID) * CS, COL[Number(ch)], CS);
        }
    }
}
```
