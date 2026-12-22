# atari.js — paddleBounce() (satır 244)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
