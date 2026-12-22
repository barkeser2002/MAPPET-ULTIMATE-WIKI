# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 5/13 · [önceki](Breakout_modul-4.md) · [sonraki](Breakout_modul-6.md)

```javascript
            if (nx < 0) { nx = 0; s.vx = -s.vx; dx = -dx; ev.wall = true; }
            else if (nx + BALL > FW) { nx = FW - BALL; s.vx = -s.vx; dx = -dx; ev.wall = true; }

            var hit = brickAt(s, nx, s.by);

            if (hit >= 0) { hitBrick(s, hit, ev); s.vx = -s.vx; dx = -dx; }
            else s.bx = nx;

            var ny = s.by + dy;

            if (ny < 0) { ny = 0; s.vy = -s.vy; dy = -dy; ev.wall = true; }

            hit = brickAt(s, s.bx, ny);

            if (hit >= 0) { hitBrick(s, hit, ev); s.vy = -s.vy; dy = -dy; }
            else s.by = ny;

            if (s.vy > 0 && s.by + BALL >= PADY && s.by + BALL <= PADY + PADH + 3 &&
                s.bx + BALL > s.px && s.bx < s.px + w)
            {
                paddleBounce(s);
                dx = s.vx / n;
                dy = s.vy / n;
                ev.paddle = true;
            }

            if (s.by > FH) { ev.lost = true; return; }
        }
    }

    function applyPower(s, t, ev)
    {
        if (t === "G") s.we = 360;
        else if (t === "Y") s.se = 300;
        else if (t === "C") s.li = Math.min(5, s.li + 1);

        s.sc += 10;
        ev.power = true;
        ev.hud = true;
    }

    function advance(s, ev)
    {
        var px0 = s.px;
        var w = pw(s);

        s.fr++;

        s.px = clamp(s.px + s.pv, 0, FW - w);

        if (s.px <= 0 || s.px >= FW - w) s.pv = 0;

        s.pv *= FRICTION;

        if (Math.abs(s.pv) < 0.05) s.pv = 0;

        if (s.we > 0) { s.we--; if (s.we === 0) { ev.hud = true; s.px = clamp(s.px, 0, FW - PADW); } }
        if (s.se > 0) { s.se--; if (s.se === 0) ev.hud = true; }
        if (s.fl > 0) s.fl--;

        var keep = [];
```
