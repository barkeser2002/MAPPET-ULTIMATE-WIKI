# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 13/13 · [önceki](Tetris_modul-12.md)

```javascript
        if (!ctx || ctx.isClosed() || !dyn)
        {
            if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);

            return false;
        }

        if (s.ph !== "play" && s.ph !== "clear") return false;

        var ev = {};
        var phBefore = s.ph;

        advance(s, ev);
        afterEvents(p, s, ev);

        if (s.ph === "over") commitHi(p, s);

        save(name, s);

        var phChanged = (s.ph !== phBefore) || ev.over;

        if (ev.moved || ev.flash || ev.clear || ev.board || ev.side || ev.hud || phChanged)
        {
            refresh(ctx, s, ev, phChanged);
            ctx.sendToPlayer();
        }

        return s.ph === "play" || s.ph === "clear";
    }

    return { open: open, input: input, tick: tick, period: LOOP };
})();
```
