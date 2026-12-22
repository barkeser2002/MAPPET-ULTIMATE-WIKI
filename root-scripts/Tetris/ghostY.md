# Tetris.js — ghostY() (satır 290)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function ghostY(s)
{
    var p = s.pc, y = p.y;

    while (!collide(s, p.t, p.r, p.x, y + 1)) y++;

    return y;
}
```
