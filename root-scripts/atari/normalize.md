# atari.js — normalize() (satır 257)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
