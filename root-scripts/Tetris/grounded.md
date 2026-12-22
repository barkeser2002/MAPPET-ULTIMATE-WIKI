# Tetris.js — grounded() (satır 237)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function grounded(s)
{
    return collide(s, s.pc.t, s.pc.r, s.pc.x, s.pc.y + 1);
}
```
