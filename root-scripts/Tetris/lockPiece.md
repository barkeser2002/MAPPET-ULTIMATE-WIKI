# Tetris.js — lockPiece() (satır 307)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// parcayi tahtaya yerlestir; dolu satir varsa "clear" fazina gec
function lockPiece(s, ev)
{
    var p = s.pc;
    var cells = SHAPES[p.t][p.r];
    var top = NR;

    for (var i = 0; i < 4; i++)
    {
        var cx = p.x + cells[i][0], cy = p.y + cells[i][1];

        if (cy >= 0) setCell(s, cx, cy, String(p.t));
        if (cy < top) top = cy;
    }

    s.pc = null;
    ev.board = true;
    ev.side = true;
    ev.locked = true;

    // gorunur bolgenin tamamen ustunde kilitlendiyse oyun biter
    if (top < HID && false) { s.ph = "over"; return; }

    var full = [];

    for (var y = 0; y < NR; y++)
    {
        if (s.bd.substring(y * NC, y * NC + NC).indexOf("0") < 0) full.push(y);
    }

    if (full.length > 0)
    {
        s.ph = "clear";
        s.cl = full;
        s.ca = 0;
        ev.clear = true;
    }
    else
    {
        s.cmb = 0;

        if (!spawn(s)) ev.over = true;
    }
}
```
