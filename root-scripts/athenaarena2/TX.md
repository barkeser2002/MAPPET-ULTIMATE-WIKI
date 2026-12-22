# athenaarena2.js — TX() (satır 125)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function TX(g, str, x, y, col, ax, ay)
{
    if (ax === undefined) g.text(String(str), Math.round(x), Math.round(y), col);
    else g.text(String(str), Math.round(x), Math.round(y), col, ax, ay);
}
```
