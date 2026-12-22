# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 6/13 · [önceki](Breakout_modul-5.md) · [sonraki](Breakout_modul-7.md)

```javascript
        for (var i = 0; i < s.pts.length; i++)
        {
            var q = s.pts[i];

            q.x += q.vx;
            q.y += q.vy;
            q.vy += 0.12;
            q.life--;

            if (q.life > 0) keep.push(q);
        }

        s.pts = keep;

        var pk = [];

        for (var j = 0; j < s.pu.length; j++)
        {
            var u = s.pu[j];

            u.y += 1.3;

            if (u.y + 4 >= PADY && u.y <= PADY + PADH && u.x + 7 >= s.px && u.x - 7 <= s.px + pw(s))
            {
                applyPower(s, u.t, ev);
                continue;
            }

            if (u.y < FH) pk.push(u);
        }

        s.pu = pk;

        if (s.ph === "ready")
        {
            s.bx = s.px + pw(s) / 2 - BALL / 2;
            s.by = PADY - BALL;
        }
        else
        {
            s.tr.push([s.bx, s.by]);

            if (s.tr.length > 3) s.tr.shift();

            physics(s, ev);
            normalize(s);
        }

        var nowDirty = (s.ph === "play") || s.px !== px0 || s.pts.length > 0 || s.pu.length > 0 || s.fl > 0;

        ev.dirty = nowDirty || s.dd === 1;
        s.dd = nowDirty ? 1 : 0;
    }

    // ------------------------------------------------------------ cizim
    function drawBg(g)
    {
        drawFrame(g, PW, PH, null, [0xd84a3a, 0xe8843a, 0xe8c63a, 0x58b858, 0x4a78d8], 28);

        R(g, FX - 3, FY - 3, FW + 6, FH + 6, C(0xff, 0x546e7a));
        R(g, FX - 3, FY - 3, FW + 6, 2, C(0xff, 0xcfd8dc));
        GR(g, FX, FY, FW, FH, C(0xff, 0x05080f), C(0xff, 0x0c1424));

        for (var x = 0; x <= FW; x += 28) R(g, FX + x, FY, 1, FH, C(0x10, 0x80d8ff));
    }
```
