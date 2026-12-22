# evren.js — shadowText() (satır 1302)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function shadowText(pen, str, x, y, rgb, ax)
{
    pen.text(str, x + 1, y + 1, 0x000000, ax);
    pen.text(str, x, y, rgb, ax);
}
```
