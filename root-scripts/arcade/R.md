# arcade.js — R() (satır 32)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tum cizim cagrilari tam sayiya yuvarlanir (Java int parametreleri icin guvenli)
function R(g, x, y, w, h, col)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    g.rect(Math.round(x), Math.round(y), iw, ih, col);
}
```
