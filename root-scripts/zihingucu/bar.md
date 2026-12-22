# zihingucu.js — bar() (satır 1509)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function bar(g, x, y, w, h, frac, col)
{
    R(g, x - 1, y - 1, w + 2, h + 2, C(0xff, 0x3b2a66));
    R(g, x, y, w, h, C(0xff, 0x120c22));
    R(g, x, y, Math.round(w * clamp(frac, 0, 1)), h, C(0xff, col));
    R(g, x, y, Math.round(w * clamp(frac, 0, 1)), 2, C(0x60, 0xffffff));
}
```
