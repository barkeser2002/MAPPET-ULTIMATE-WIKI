# atari.js — brickAt() (satır 163)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- fizik
function brickAt(s, x, y)
{
    var cw = BW + GAP, rh = BH + GAP;
    var c0 = Math.floor((x - BX0) / cw), c1 = Math.floor((x + BALL - 1 - BX0) / cw);
    var r0 = Math.floor((y - BY0) / rh), r1 = Math.floor((y + BALL - 1 - BY0) / rh);

    for (var r = r0; r <= r1; r++)
    {
        for (var c = c0; c <= c1; c++)
        {
            if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
            if (s.br.charAt(r * COLS + c) === "0") continue;

            var bx = BX0 + c * cw, by = BY0 + r * rh;

            if (x < bx + BW && x + BALL > bx && y < by + BH && y + BALL > by) return r * COLS + c;
        }
    }

    return -1;
}
```
