# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 7/13 · [önceki](Breakout_modul-6.md) · [sonraki](Breakout_modul-8.md)

```javascript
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
                R(g, x, y, BW, BH, C(0xff, 0xcfd8dc));
                R(g, x + 2, y + 2, BW - 4, BH - 4, C(0xff, ROWC[r]));
                R(g, x, y + BH - 1, BW, 1, C(0xff, 0x78909c));
            }
            else
            {
                GR(g, x, y, BW, BH, C(0xff, 0xffffff), C(0xff, ROWC[r]));
                R(g, x, y + BH - 1, BW, 1, C(0x70, 0x000000));
            }
        }
    }

    function drawDyn(g, s)
    {
        g.removeAll();

        if (s.fl > 0) R(g, FX, FY, FW, FH, C(Math.min(0x70, s.fl * 0x12), 0xff1744));

        for (var t = 0; t < s.tr.length; t++)
        {
            R(g, FX + Math.round(s.tr[t][0]), FY + Math.round(s.tr[t][1]), BALL, BALL, C(0x18 + t * 0x18, 0xffffff));
        }

        var w = pw(s);
        var px = FX + Math.round(s.px), py = FY + PADY;

        R(g, px - 1, py - 1, w + 2, PADH + 2, C(s.we > 0 ? 0x70 : 0x40, 0x40c4ff));
        GR(g, px, py, w, PADH, C(0xff, 0xe1f5fe), C(0xff, 0x0288d1));
        R(g, px + Math.floor(w / 2) - 1, py, 2, PADH, C(0xff, 0xffffff));

        var bx = FX + Math.round(s.bx), by = FY + Math.round(s.by);

        R(g, bx - 1, by - 1, BALL + 2, BALL + 2, C(0x60, 0xffffff));
        R(g, bx, by, BALL, BALL, C(0xff, 0xffffff));

        for (var i = 0; i < s.pts.length; i++)
        {
            var q = s.pts[i];
```
