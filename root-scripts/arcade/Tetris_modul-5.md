# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 5/13 · [önceki](Tetris_modul-4.md) · [sonraki](Tetris_modul-6.md)

```javascript
        var lv = 1 + Math.floor(s.ln / 10);

        if (lv > s.lv) { s.lv = lv; ev.levelUp = true; }

        s.cl = [];
        s.ca = 0;
        s.ph = "play";
        ev.board = true;
        ev.hud = true;
        ev.side = true;
        ev.lines = n;

        if (!spawn(s)) ev.over = true;
    }

    function hardDrop(s, ev)
    {
        var p = s.pc, y = p.y, n = 0;

        while (!collide(s, p.t, p.r, p.x, y + 1)) { y++; n++; }

        p.y = y;
        s.sc += 2 * n;
        ev.hud = true;
        ev.hard = true;

        lockPiece(s, ev);
    }

    function softDrop(s, ev)
    {
        var p = s.pc;

        if (!collide(s, p.t, p.r, p.x, p.y + 1))
        {
            p.y++;
            s.sc += 1;
            s.gc = 0;
            ev.hud = true;

            return true;
        }

        return false;
    }

    function holdPiece(s, ev)
    {
        if (!s.ch || !s.pc) return false;

        var cur = s.pc.t;

        if (s.hd === 0)
        {
            s.hd = cur;

            if (!spawn(s)) ev.over = true;
        }
        else
        {
            var t = s.hd;
            var np = { t: t, r: 0, x: Math.floor((NC - SIZE[t]) / 2), y: 0 };

            s.hd = cur;
            s.pc = np;
            s.gc = 0;
            s.ld = 0;
            s.rs = 0;

            if (collide(s, t, 0, np.x, np.y)) { s.ph = "over"; ev.over = true; }
        }

        s.ch = false;
        ev.side = true;

        return true;
    }

    function advance(s, ev)
    {
        s.fr++;

        if (s.ph === "clear")
        {
            s.ca++;
            ev.flash = true;

            if (s.ca >= 4) collapse(s, ev);
```
