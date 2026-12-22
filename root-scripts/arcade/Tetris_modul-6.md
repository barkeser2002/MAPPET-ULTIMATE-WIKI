# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 6/13 · [önceki](Tetris_modul-5.md) · [sonraki](Tetris_modul-7.md)

```javascript
            return;
        }

        if (s.ph !== "play" || !s.pc) return;

        s.gc++;

        if (grounded(s))
        {
            s.ld++;

            if (s.ld >= LOCK_LOOPS) { lockPiece(s, ev); ev.moved = true; }

            return;
        }

        if (s.gc >= dropLoops(s.lv))
        {
            s.gc = 0;
            s.pc.y++;
            s.ld = 0;
            ev.moved = true;
        }
    }

    // ------------------------------------------------------------ cizim
    function cell(g, x, y, rgb, size, alpha)
    {
        var a = alpha === undefined ? 0xff : alpha;

        GR(g, x, y, size - 1, size - 1, C(a, mix(rgb, 0xffffff, 0.42)), C(a, mix(rgb, 0x000000, 0.18)));
    }

    function drawBg(g)
    {
        drawFrame(g, PW, PH, "T E T R \u0130 S", [0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350], 28);

        var bw = NC * CS, bh = (NR - HID) * CS;

        R(g, BX - 3, BY - 3, bw + 6, bh + 6, C(0xff, 0x546e7a));
        R(g, BX - 3, BY - 3, bw + 6, 2, C(0xff, 0xcfd8dc));
        GR(g, BX, BY, bw, bh, C(0xff, 0x05080f), C(0xff, 0x0b1322));

        for (var x = 1; x < NC; x++) R(g, BX + x * CS - 1, BY, 1, bh, C(0x12, 0x80d8ff));
        for (var y = 1; y < NR - HID; y++) R(g, BX, BY + y * CS - 1, bw, 1, C(0x12, 0x80d8ff));

        TX(g, "TUT", 47, 38, 0x80d8ff, 0.5, 0);
        R(g, 12, 50, 70, 54, C(0xff, 0x37474f));
        R(g, 13, 51, 68, 52, C(0xff, 0x0b1019));

        TX(g, "SIRADAK\u0130", 253, 38, 0x80d8ff, 0.5, 0);

        for (var n = 0; n < 3; n++)
        {
            R(g, 219, 50 + n * 46, 70, 42, C(0xff, 0x37474f));
            R(g, 220, 51 + n * 46, 68, 40, C(0xff, 0x0b1019));
        }
    }
```
