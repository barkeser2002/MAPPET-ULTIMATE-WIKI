# arcade.js — drawBox() (satır 109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kutu: cerceveli, ustte renkli seritli bilgi penceresi
function drawBox(g, x, y, w, h, color, alpha)
{
    R(g, x - 1, y - 1, w + 2, h + 2, C(0x80, color));
    R(g, x, y, w, h, C(alpha === undefined ? 0xf2 : alpha, 0x04090a));
    R(g, x, y, w, 2, C(0xff, color));
    R(g, x, y + h - 2, w, 2, C(0xff, color));
}
```
