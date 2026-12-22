# Tetris.js — softDrop() (satır 409)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function softDrop(s, ev)
{
    var p = s.pc;

    if (!collide(s, p.t, p.r, p.x, p.y + 1))
    {
        p.y++;
        s.sc += 1;
        s.gc = 0;
        ev.hud = true;

        return true;
    }

    return false;
}
```
