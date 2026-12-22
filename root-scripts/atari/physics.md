# atari.js — physics() (satır 275)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function physics(s, ev)
{
    var n = Math.max(1, Math.ceil(spd(s) / 2));
    var dx = s.vx / n, dy = s.vy / n;
    var w = pw(s);

    for (var k = 0; k < n; k++)
    {
        // yatay hareket
        var nx = s.bx + dx;

        if (nx < 0) { nx = 0; s.vx = -s.vx; dx = -dx; ev.wall = true; }
        else if (nx + BALL > FW) { nx = FW - BALL; s.vx = -s.vx; dx = -dx; ev.wall = true; }

        var hit = brickAt(s, nx, s.by);

        if (hit >= 0) { hitBrick(s, hit, ev); s.vx = -s.vx; dx = -dx; }
        else s.bx = nx;

        // dikey hareket
        var ny = s.by + dy;

        if (ny < 0) { ny = 0; s.vy = -s.vy; dy = -dy; ev.wall = true; }

        hit = brickAt(s, s.bx, ny);

        if (hit >= 0) { hitBrick(s, hit, ev); s.vy = -s.vy; dy = -dy; }
        else s.by = ny;

        // raket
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
```
