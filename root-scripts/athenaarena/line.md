# athenaarena.js — line() (satır 771)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function line(col, text, color, h)
{
    return col.label(String(text)).h(h || 12).color(color === undefined ? 0xcfd8dc : color);
}
```
