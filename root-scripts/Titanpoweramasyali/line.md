# Titanpoweramasyali.js — line() (satır 313)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function line(col, text, color, h)
{
    return col.label(String(text)).h(h || 12).color(color === undefined ? 0xcfd8dc : color);
}
```
