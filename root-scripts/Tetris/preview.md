# Tetris.js — preview() (satır 611)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function preview(g, t, bx, by, bw, bh, size, alpha)
{
    if (t === 0) return;

    var cells = SHAPES[t][0];
    var minx = 9, maxx = 0, miny = 9, maxy = 0;

    for (var i = 0; i < 4; i++)
    {
        minx = Math.min(minx, cells[i][0]); maxx = Math.max(maxx, cells[i][0]);
        miny = Math.min(miny, cells[i][1]); maxy = Math.max(maxy, cells[i][1]);
    }

    var w = (maxx - minx + 1) * size, h = (maxy - miny + 1) * size;
    var ox = bx + Math.floor((bw - w) / 2), oy = by + Math.floor((bh - h) / 2);

    for (var k = 0; k < 4; k++)
    {
        cell(g, ox + (cells[k][0] - minx) * size, oy + (cells[k][1] - miny) * size, COL[t], size, alpha);
    }
}
```
