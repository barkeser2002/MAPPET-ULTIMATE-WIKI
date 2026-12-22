# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 30/31 · [önceki](Chess-29.md) · [sonraki](Chess-31.md)

```javascript
                if (m >= 0) s.hint = [m & 63, (m >> 6) & 63];
            }
        }
        else if (key === "opts")
        {
            s.mnu = true;
            s.sel = -1;
            s.msel = 0;
        }
    }

    function onClick(p, s, x, y, btn, evt)
    {
        if (s.mnu)
        {
            var row = menuRowAt(s, x, y);

            if (row >= 0) { s.msel = row; menuActivate(p, s, row, x, evt); }

            return;
        }

        if (s.promo)
        {
            if (btn === 1) { s.promo = null; s.sel = -1; return; }

            var t = promoAt(x, y);

            if (t > 0) finishPromo(p, s, t, evt);

            return;
        }

        if (btn === 1) { s.sel = -1; return; }

        var col = clamp(Math.floor(x / CS), 0, 7), r = clamp(Math.floor(y / CS), 0, 7);
        var sq = s.flip ? (7 - r) * 8 + (7 - col) : r * 8 + col;

        cellAction(p, s, sq, evt);
    }

    function input(c, p, ctx, key, last)
    {
        if (!ctx.get("hud")) return;

        var name = nm(p), s = load(name);

        if (!s) return;

        var prevB = s.b, evt = { full: false, ai: false };

        if (key.length > 0)
        {
            if (key === "menu") { save(name, s); openGame(c, p, "hub"); return; }

            onKey(p, s, key, evt);
        }
        else if (last === "board")
        {
            var x = 0, y = 0, btn = 0;

            try
            {
                var list = ctx.getData().getList("board");

                x = list.getFloat(0);
                y = list.getFloat(1);
                btn = Math.floor(list.getFloat(4));
            }
            catch (err) { return; }
```
