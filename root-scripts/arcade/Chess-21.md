# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 21/31 · [önceki](Chess-20.md) · [sonraki](Chess-22.md)

```javascript
                var isCap = b[to] !== 0 || (Math.abs(b[s.sel]) === 1 && (s.sel & 7) !== (to & 7));

                if (isCap) corners(g, p[0], p[1], C(0xe0, 0xe53935));
                else dot(g, p[0] + CS / 2, p[1] + CS / 2, C(0x90, 0x1b5e20));
            }
        }
    }

    function drawSq(g, s, i)
    {
        g.removeAll();

        var pc = decB(s.b)[i];

        if (pc === 0) return;

        var p = scr(s, i);

        R(g, p[0] + 5, p[1] + 25, 20, 3, C(0x38, 0x000000));
        R(g, p[0] + 3, p[1] + 26, 24, 2, C(0x28, 0x000000));
        Sprites.draw(g, pc, p[0] + 1, p[1] + 1, 2);
    }

    function drawTop(g, s)
    {
        g.removeAll();

        if (s.mnu) return;

        if (s.sel >= 0)
        {
            var q = scr(s, s.sel);

            border(g, q[0], q[1], CS, CS, 2, C(0xff, 0xffd740));
        }

        if (s.cur >= 0 && humanTurn(s))
        {
            var p = scr(s, s.cur);

            border(g, p[0] + 1, p[1] + 1, CS - 2, CS - 2, 2, C(0xe0, 0x40c4ff));
        }
    }

    // --- yan panel
    function counts(b)
    {
        var w = [0, 0, 0, 0, 0, 0, 0], k = [0, 0, 0, 0, 0, 0, 0];

        for (var i = 0; i < 64; i++)
        {
            if (b[i] > 0) w[b[i]]++;
            else if (b[i] < 0) k[-b[i]]++;
        }

        return { w: w, b: k };
    }

    // 'side' tarafinin aldigi rakip taslar
    function capturedBy(b, side)
    {
        var init = [0, 8, 2, 2, 2, 1, 1], cn = counts(b), enemy = side === 1 ? cn.b : cn.w;
        var pts = 0, vals = [0, 1, 3, 3, 5, 9, 0];

        for (var t = 5; t >= 1; t--) pts += Math.max(0, init[t] - enemy[t]) * vals[t];
```
