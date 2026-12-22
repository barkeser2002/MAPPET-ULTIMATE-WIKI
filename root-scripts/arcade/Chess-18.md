# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 18/31 · [önceki](Chess-17.md) · [sonraki](Chess-19.md)

```javascript
            if (hit.length > 0)
            {
                if (hit.length > 1 || ((hit[0] >> 12) & 7) !== 0) { s.promo = { f: s.sel, t: sq }; return; }

                doMove(p, s, hit[0], evt);

                return;
            }
        }

        if (pc * s.t > 0) s.sel = (s.sel === sq) ? -1 : sq;
        else s.sel = -1;
    }

    function doUndo(s, evt)
    {
        if (s.think || s.und.length === 0) return;

        var pops = 1;

        if (s.mode === 1 && s.ph === "play" && s.t === s.me) pops = 2;

        pops = Math.min(pops, s.und.length);

        var u = null;

        while (pops-- > 0) u = s.und.pop();

        s.b = u.b; s.t = u.t; s.cr = u.cr; s.ep = u.ep; s.hm = u.hm; s.fm = u.fm; s.lm = u.lm;
        s.mv.length = u.nm;
        s.keys.length = u.nk;
        s.sel = -1; s.hint = null; s.promo = null; s.cm = false;

        updateStatus(s);

        if (aiToMove(s)) evt.ai = true;
    }

    function chooseMove(s)
    {
        return pickMove(posOf(s), CFG[s.lv]);
    }

    // ================================================================ CIZIM
    function scr(s, i)
    {
        var r = i >> 3, c = i & 7;

        if (s.flip) { r = 7 - r; c = 7 - c; }

        return [BX + c * CS, BY + r * CS];
    }

    function border(g, x, y, w, h, t, col)
    {
        R(g, x, y, w, t, col);
        R(g, x, y + h - t, w, t, col);
        R(g, x, y, t, h, col);
        R(g, x + w - t, y, t, h, col);
    }
```
