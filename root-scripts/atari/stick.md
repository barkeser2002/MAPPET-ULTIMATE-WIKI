# atari.js — stick() (satır 143)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function stick(s)
{
    s.bx = s.px + pw(s) / 2 - BALL / 2;
    s.by = PADY - BALL;
    s.vx = 0;
    s.vy = 0;
    s.tr = [];
}
```
