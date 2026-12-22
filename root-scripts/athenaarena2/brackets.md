# athenaarena2.js — brackets() (satır 144)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function brackets(g, x, y, w, h, len, col)
{
    R(g, x, y, len, 1, col); R(g, x, y, 1, len, col);
    R(g, x + w - len, y, len, 1, col); R(g, x + w - 1, y, 1, len, col);
    R(g, x, y + h - 1, len, 1, col); R(g, x, y + h - len, 1, len, col);
    R(g, x + w - len, y + h - 1, len, 1, col); R(g, x + w - 1, y + h - len, 1, len, col);
}
```
