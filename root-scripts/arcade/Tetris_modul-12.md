# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 12/13 · [önceki](Tetris_modul-11.md) · [sonraki](Tetris_modul-13.md)

```javascript
        if (key === "left" && playing) tryMove(s, -1);
        else if (key === "right" && playing) tryMove(s, 1);
        else if (key === "rot" && playing) tryRotate(s, 1);
        else if (key === "rotl" && playing) tryRotate(s, -1);
        else if (key === "down" && playing)
        {
            if (!softDrop(s, ev)) { s.ld = LOCK_LOOPS; }
        }
        else if (key === "hold" && playing) holdPiece(s, ev);
        else if (key === "space")
        {
            if (playing) { hardDrop(s, ev); sfx(p, "minecraft:block.anvil.land", 0.4, 1.6); }
            else if (s.ph === "menu") { s = newGame(s.hi, "play"); ev.board = ev.side = ev.hud = true; }
            else if (s.ph === "pause") { s.ph = s.pp === "clear" ? "clear" : "play"; }
            else if (s.ph === "over") { s = newGame(Math.max(s.hi, s.sc), "play"); ev.board = ev.side = ev.hud = true; }
        }
        else if (key === "pause")
        {
            if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }
            else if (s.ph === "pause") s.ph = s.pp === "clear" ? "clear" : "play";
        }
        else if (key === "restart" && s.ph !== "menu")
        {
            commitHi(p, s);
            s = newGame(s.hi, "play");
            ev.board = ev.side = ev.hud = true;
        }

        afterEvents(p, s, ev);

        if (s.ph === "over") commitHi(p, s);

        save(name, s);

        refresh(ctx, s, ev, s.ph !== phBefore || ev.over);

        if (s.ph === "play" || s.ph === "clear") Loop.ensure(c, p, "tt", LOOP);
    }

    function tick(c, p, ctx)
    {
        var name = nm(p);
        var s = load(name);

        if (!s) return false;

        var dyn = ctx ? ctx.get("dyn") : null;
```
