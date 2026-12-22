# athenaarena2.js — sparkle() (satır 152)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sparkle(g, x, y, r, col, a)
{
    R(g, x - r, y, r * 2 + 1, 1, C(a, col));
    R(g, x, y - r, 1, r * 2 + 1, C(a, col));
    R(g, x, y, 1, 1, C(Math.min(255, a + 40), 0xffffff));
}
```
