# Tetris.js — tryMove() (satır 252)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function tryMove(s, dx)
{
    var p = s.pc;

    if (collide(s, p.t, p.r, p.x + dx, p.y)) return false;

    p.x += dx;
    touched(s);

    return true;
}
```
