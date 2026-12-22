# Tetris.js — handler() (satır 797)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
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

    ensureLoop(c, p, s);
}
```
