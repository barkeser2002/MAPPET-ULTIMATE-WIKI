# Tetris.js — hardDrop() (satır 395)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function hardDrop(s, ev)
{
    var p = s.pc, y = p.y, n = 0;

    while (!collide(s, p.t, p.r, p.x, y + 1)) { y++; n++; }

    p.y = y;
    s.sc += 2 * n;
    ev.hud = true;
    ev.hard = true;

    lockPiece(s, ev);
}
```
