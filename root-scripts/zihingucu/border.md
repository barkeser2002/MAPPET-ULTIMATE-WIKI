# zihingucu.js — border() (satır 113)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function border(g, x, y, w, h, t, col)
{
    R(g, x, y, w, t, col);
    R(g, x, y + h - t, w, t, col);
    R(g, x, y, t, h, col);
    R(g, x + w - t, y, t, h, col);
}
```
