# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 29/31 · [önceki](Chess-28.md) · [sonraki](Chess-30.md)

```javascript
                menuActivate(p, s, L.rows.indexOf(which), undefined, evt);
            }
            else if (key === "up") s.msel = (s.msel + L.rows.length - 1) % L.rows.length;
            else if (key === "down") s.msel = (s.msel + 1) % L.rows.length;
            else if (key === "left") s.lv = clamp(s.lv - 1, 1, 3);
            else if (key === "right") s.lv = clamp(s.lv + 1, 1, 3);
            else if (key === "ok") menuActivate(p, s, s.msel, 1, evt);
            else if ((key === "opts") && !s.fresh) s.mnu = false;

            return;
        }

        if (s.promo)
        {
            var map = { d1: 5, d2: 4, d3: 3, d4: 2, restart: 4 };

            if (map[key]) finishPromo(p, s, map[key], evt);

            return;
        }

        if (key === "left" || key === "right" || key === "up" || key === "down")
        {
            var dx = key === "left" ? -1 : (key === "right" ? 1 : 0);
            var dy = key === "up" ? -1 : (key === "down" ? 1 : 0);

            if (s.flip) { dx = -dx; dy = -dy; }

            s.cur = clamp((s.cur >> 3) + dy, 0, 7) * 8 + clamp((s.cur & 7) + dx, 0, 7);
        }
        else if (key === "ok") cellAction(p, s, s.cur, evt);
        else if (key === "undo") doUndo(s, evt);
        else if (key === "restart")
        {
            begin(s, s.mode, s.me);
            evt.full = true;

            if (aiToMove(s)) evt.ai = true;
        }
        else if (key === "flip") { s.flip = !s.flip; evt.full = true; }
        else if (key === "theme") { s.th = (s.th + 1) % THEMES.length; evt.full = true; }
        else if (key === "hint")
        {
            if (humanTurn(s))
            {
                var m = pickMove(posOf(s), CFG_HINT);
```
