# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 4/13 · [önceki](Breakout_modul-3.md) · [sonraki](Breakout_modul-5.md)

```javascript
        setBrick(s, i, "0");
        s.sc += ROWPTS[r] * mult;
        s.sp = Math.min(6.0, s.sp + 0.03);
        ev.brick = r;

        for (var k = 0; k < 4 && s.pts.length < 14; k++)
        {
            s.pts.push({
                x: x + (Math.random() - 0.5) * BW * 0.8,
                y: y,
                vx: (Math.random() - 0.5) * 3.2,
                vy: -Math.random() * 2.2 - 0.2,
                life: 10 + Math.floor(Math.random() * 6),
                c: ROWC[r]
            });
        }

        if (Math.random() < 0.14 && s.pu.length < 3)
        {
            var q = Math.random();

            s.pu.push({ x: x, y: y, t: q < 0.42 ? "G" : (q < 0.8 ? "Y" : "C") });
        }
    }

    function paddleBounce(s)
    {
        var w = pw(s);
        var rel = clamp(((s.bx + BALL / 2) - (s.px + w / 2)) / (w / 2), -1, 1);
        var ang = clamp(rel * 1.05 + s.pv * 0.04, -1.2, 1.2);
        var v = spd(s);

        s.vx = v * Math.sin(ang);
        s.vy = -v * Math.cos(ang);
        s.by = PADY - BALL;
        s.cb = 0;
    }

    function normalize(s)
    {
        var sp = spd(s);
        var m = Math.sqrt(s.vx * s.vx + s.vy * s.vy);

        if (m < 0.001) return;

        var minVy = sp * 0.3;
        var vy = clamp(s.vy, -sp, sp);

        if (Math.abs(vy) < minVy) vy = (vy < 0 ? -minVy : minVy);

        var vx = Math.sqrt(Math.max(0, sp * sp - vy * vy));

        s.vx = (s.vx < 0 ? -1 : 1) * vx;
        s.vy = vy;
    }

    function physics(s, ev)
    {
        var n = Math.max(1, Math.ceil(spd(s) / 2));
        var dx = s.vx / n, dy = s.vy / n;
        var w = pw(s);

        for (var k = 0; k < n; k++)
        {
            var nx = s.bx + dx;
```
