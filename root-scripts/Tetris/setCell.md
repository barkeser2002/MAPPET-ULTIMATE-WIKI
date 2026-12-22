# Tetris.js — setCell() (satır 299)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function setCell(s, x, y, ch)
{
    var i = y * NC + x;

    s.bd = s.bd.substring(0, i) + ch + s.bd.substring(i + 1);
}
```
