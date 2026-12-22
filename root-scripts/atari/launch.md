# atari.js — launch() (satır 152)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function launch(s)
{
    var ang = (Math.random() - 0.5) * 0.7;
    var v = spd(s);

    s.vx = v * Math.sin(ang);
    s.vy = -v * Math.cos(ang);
    s.ph = "play";
}
```
