# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 7/13 · [önceki](Tetris_modul-6.md) · [sonraki](Tetris_modul-8.md)

```javascript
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

    function drawDyn(g, s)
    {
        g.removeAll();

        if (s.ph === "clear")
        {
            var on = (s.ca % 2 === 0);

            for (var i = 0; i < s.cl.length; i++)
            {
                var ry = s.cl[i] - HID;

                if (ry >= 0) R(g, BX, BY + ry * CS, NC * CS, CS - 1, C(on ? 0xe0 : 0x70, 0xffffff));
            }

            return;
        }

        if (!s.pc || s.ph === "over") return;

        var p = s.pc;
        var cells = SHAPES[p.t][p.r];
        var gy = ghostY(s);
        var k, cx, cy;

        if (gy !== p.y)
        {
            for (k = 0; k < 4; k++)
            {
                cx = p.x + cells[k][0];
                cy = gy + cells[k][1] - HID;

                if (cy >= 0) R(g, BX + cx * CS, BY + cy * CS, CS - 1, CS - 1, C(0x40, COL[p.t]));
            }
        }

        for (k = 0; k < 4; k++)
        {
            cx = p.x + cells[k][0];
            cy = p.y + cells[k][1] - HID;

            if (cy >= 0) cell(g, BX + cx * CS, BY + cy * CS, COL[p.t], CS);
        }
    }

    function preview(g, t, bx, by, bw, bh, size, alpha)
    {
        if (t === 0) return;

        var cells = SHAPES[t][0];
        var minx = 9, maxx = 0, miny = 9, maxy = 0;
```
