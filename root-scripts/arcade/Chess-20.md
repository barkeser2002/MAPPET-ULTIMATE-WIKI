# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 20/31 · [önceki](Chess-19.md) · [sonraki](Chess-21.md)

```javascript
            var sr = s.flip ? 7 - (i >> 3) : (i >> 3);
            var sc = s.flip ? 7 - (i & 7) : (i & 7);
            var tc = C(0xff, dark ? mix(th.l, th.d, 0.15) : mix(th.d, 0x000000, 0.1));

            if (sr === 7) TX(g, FILES.charAt(i & 7), p[0] + CS - 8, p[1] + CS - 10, tc);
            if (sc === 0) TX(g, String(8 - (i >> 3)), p[0] + 2, p[1] + 2, tc);
        }
    }

    function tint(g, s, sq, col)
    {
        var p = scr(s, sq);

        R(g, p[0], p[1], CS, CS, col);
    }

    function drawHl(g, s)
    {
        g.removeAll();

        var i, p, b = decB(s.b);

        if (s.lm)
        {
            tint(g, s, s.lm[0], C(0x70, 0xf5d442));
            tint(g, s, s.lm[1], C(0x80, 0xf5d442));
        }

        if (s.hint)
        {
            tint(g, s, s.hint[0], C(0x90, 0x40c4ff));
            tint(g, s, s.hint[1], C(0xa0, 0x40c4ff));
        }

        if (s.chk)
        {
            var ks = kingSq(b, s.t);

            if (ks >= 0)
            {
                p = scr(s, ks);
                R(g, p[0], p[1], CS, CS, C(0x80, 0xff1744));
                R(g, p[0] + 4, p[1] + 4, CS - 8, CS - 8, C(0x70, 0xff5252));
                R(g, p[0] + 9, p[1] + 9, CS - 18, CS - 18, C(0x70, 0xff8a80));
            }
        }

        if (s.sel >= 0 && !s.mnu)
        {
            tint(g, s, s.sel, C(0xa0, 0x7cb342));

            var cands = legalFrom(s, s.sel), seen = {};

            for (i = 0; i < cands.length; i++)
            {
                var to = (cands[i] >> 6) & 63;

                if (seen[to]) continue;

                seen[to] = true;
                p = scr(s, to);
```
