# Tetris.js — spawn() (satır 214)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
