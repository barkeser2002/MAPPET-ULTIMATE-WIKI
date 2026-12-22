# atari.js — drawBricks() (satır 432)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 2: tuglalar (sadece tugla kirilinca guncellenir)
function drawBricks(g, s)
{
    g.removeAll();

    for (var i = 0; i < ROWS * COLS; i++)
    {
        var ch = s.br.charAt(i);

        if (ch === "0") continue;

        var r = Math.floor(i / COLS), c = i % COLS;
        var x = FX + BX0 + c * (BW + GAP);
        var y = FY + BY0 + r * (BH + GAP);

        if (ch === "2")
        {
            g.rect(x, y, BW, BH, C(0xff, 0xcfd8dc));
            g.rect(x + 2, y + 2, BW - 4, BH - 4, C(0xff, ROWC[r]));
            g.rect(x, y + BH - 1, BW, 1, C(0xff, 0x78909c));
        }
        else
        {
            g.gradient(x, y, BW, BH, C(0xff, 0xffffff), C(0xff, ROWC[r]));
            g.rect(x, y + BH - 1, BW, 1, C(0x70, 0x000000));
        }
    }
}
```
