# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 11/13 · [önceki](Breakout_modul-10.md) · [sonraki](Breakout_modul-12.md)

```javascript
        render(c, p, s);
    }

    function input(c, p, ctx, key, last)
    {
        if (key.length === 0) return;
        if (!ctx.get("dyn")) return;

        var name = nm(p);
        var s = load(name);

        if (!s) return;

        if (key === "menu")
        {
            if (s.ph === "play" || s.ph === "ready") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);
            openGame(c, p, "hub");

            return;
        }

        var phBefore = s.ph;
        var fresh = false;
        var moving = (s.ph === "ready" || s.ph === "play");

        if (key === "left" && moving) s.pv = Math.max(-MAXV, s.pv - IMPULSE);
        else if (key === "right" && moving) s.pv = Math.min(MAXV, s.pv + IMPULSE);
        else if (key === "stop" && moving) s.pv = 0;
        else if (key === "space")
        {
            if (s.ph === "menu") { s = newGame(s.hi, 1, 0, 3, "ready"); fresh = true; }
            else if (s.ph === "ready") launch(s);
            else if (s.ph === "pause") s.ph = s.pp;
            else if (s.ph === "over") { s = newGame(Math.max(s.hi, s.sc), 1, 0, 3, "ready"); fresh = true; }
            else if (s.ph === "win") { s = newGame(s.hi, s.lv + 1, s.sc, s.li, "ready"); fresh = true; }
        }
        else if (key === "pause")
        {
            if (moving) { s.pp = s.ph; s.ph = "pause"; }
            else if (s.ph === "pause") s.ph = s.pp;
        }
        else if (key === "restart" && s.ph !== "menu")
        {
            commitHi(p, s);
            s = newGame(s.hi, 1, 0, 3, "ready");
            fresh = true;
        }

        save(name, s);

        drawDyn(ctx.get("dyn"), s);
```
