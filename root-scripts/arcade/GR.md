# arcade.js — GR() (satır 41)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
function GR(g, x, y, w, h, c1, c2, horiz)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    if (horiz) g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2, true);
    else g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2);
}
```
