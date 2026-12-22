# atari.js — applyPower() (satır 318)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyPower(s, t, ev)
{
    if (t === "G") s.we = 360;
    else if (t === "Y") s.se = 300;
    else if (t === "C") s.li = Math.min(5, s.li + 1);

    s.sc += 10;
    ev.power = true;
    ev.hud = true;
}
```
