# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 3/13 · [önceki](Tetris_modul-2.md) · [sonraki](Tetris_modul-4.md)

```javascript
    function collide(s, t, rot, x, y)
    {
        var cells = SHAPES[t][rot];

        for (var i = 0; i < 4; i++)
        {
            var cx = x + cells[i][0], cy = y + cells[i][1];

            if (cx < 0 || cx >= NC || cy >= NR) return true;
            if (cy >= 0 && cellAt(s, cx, cy) !== "0") return true;
        }

        return false;
    }

    function spawn(s)
    {
        refill(s);

        var t = s.nx.shift();

        refill(s);

        s.pc = { t: t, r: 0, x: Math.floor((NC - SIZE[t]) / 2), y: 0 };
        s.ch = true;
        s.gc = 0;
        s.ld = 0;
        s.rs = 0;

        if (collide(s, t, 0, s.pc.x, s.pc.y))
        {
            s.ph = "over";
            return false;
        }

        return true;
    }

    function grounded(s) { return collide(s, s.pc.t, s.pc.r, s.pc.x, s.pc.y + 1); }

    function touched(s)
    {
        if (grounded(s) && s.rs < 12)
        {
            s.ld = 0;
            s.rs++;
        }
    }

    function tryMove(s, dx)
    {
        var p = s.pc;

        if (collide(s, p.t, p.r, p.x + dx, p.y)) return false;

        p.x += dx;
        touched(s);

        return true;
    }

    function tryRotate(s, dir)
    {
        var p = s.pc;

        if (p.t === 2) return false;

        var nr = (p.r + dir + 4) % 4;

        for (var i = 0; i < KICKS.length; i++)
        {
            var kx = KICKS[i][0], ky = KICKS[i][1];

            if (!collide(s, p.t, nr, p.x + kx, p.y + ky))
            {
                p.r = nr;
                p.x += kx;
                p.y += ky;
                touched(s);

                return true;
            }
        }

        return false;
    }
```
