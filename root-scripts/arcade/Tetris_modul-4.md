# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 4/13 · [önceki](Tetris_modul-3.md) · [sonraki](Tetris_modul-5.md)

```javascript
    function ghostY(s)
    {
        var p = s.pc, y = p.y;

        while (!collide(s, p.t, p.r, p.x, y + 1)) y++;

        return y;
    }

    function setCell(s, x, y, ch)
    {
        var i = y * NC + x;

        s.bd = s.bd.substring(0, i) + ch + s.bd.substring(i + 1);
    }

    function lockPiece(s, ev)
    {
        var p = s.pc;
        var cells = SHAPES[p.t][p.r];

        for (var i = 0; i < 4; i++)
        {
            var cx = p.x + cells[i][0], cy = p.y + cells[i][1];

            if (cy >= 0) setCell(s, cx, cy, String(p.t));
        }

        s.pc = null;
        ev.board = true;
        ev.side = true;
        ev.locked = true;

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

    function collapse(s, ev)
    {
        var n = s.cl.length;
        var keep = "";

        for (var y = 0; y < NR; y++)
        {
            if (s.cl.indexOf(y) < 0) keep += s.bd.substring(y * NC, y * NC + NC);
        }

        var add = "";

        for (var i = 0; i < n * NC; i++) add += "0";

        s.bd = add + keep;

        var pts = LINEPTS[n] * s.lv;

        if (n === 4 && s.b2b) pts = Math.floor(pts * 1.5);

        s.b2b = (n === 4);
        s.cmb++;

        if (s.cmb >= 2) pts += 50 * (s.cmb - 1) * s.lv;

        s.sc += pts;
        s.ln += n;
```
