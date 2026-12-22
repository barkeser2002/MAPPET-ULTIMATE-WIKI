# athenaarena2.js — R() (satır 106)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function R(g, x, y, w, h, col)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    g.rect(Math.round(x), Math.round(y), iw, ih, col);
}
```
