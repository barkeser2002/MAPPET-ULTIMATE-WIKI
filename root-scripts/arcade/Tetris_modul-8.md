# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 8/13 · [önceki](Tetris_modul-7.md) · [sonraki](Tetris_modul-9.md)

```javascript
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

    function drawSide(g, s)
    {
        g.removeAll();

        preview(g, s.hd, 13, 51, 68, 52, 10, s.ch ? 0xff : 0x70);

        for (var n = 0; n < 3; n++) preview(g, s.nx[n] || 0, 220, 51 + n * 46, 68, 40, 8);
    }

    function drawHud(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);

        TX(g, "SKOR", 12, 116, 0x80d8ff);
        TX(g, pad(s.sc, 7), 12, 127, 0xffe082);
        TX(g, "SEV\u0130YE", 12, 144, 0x80d8ff);
        TX(g, String(s.lv), 12, 155, 0xffffff);
        TX(g, "SATIR", 12, 172, 0x80d8ff);
        TX(g, String(s.ln), 12, 183, 0xffffff);

        if (s.cmb >= 2) TX(g, "KOMB\u0130 x" + s.cmb, 12, 200, 0xffd740);
        if (s.b2b) TX(g, "B2B", 12, 212, 0xff7043);

        TX(g, "REKOR", 219, 192, 0x80d8ff);
        TX(g, pad(hi, 7), 219, 203, 0xffe082);

        TX(g, "\u2190 \u2192 hareket \u2022 \u2191 d\u00f6nd\u00fcr \u2022 \u2193 yava\u015f \u2022 SPACE h\u0131zl\u0131 \u2022 C tut \u2022 P ara \u2022 M men\u00fc", PW / 2, PH - 13, 0x607d8b, 0.5, 0);
    }

    function drawOvl(g, s)
    {
        g.removeAll();
```
