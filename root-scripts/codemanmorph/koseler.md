# codemanmorph.js — koseler() (satır 82)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function koseler(g, x, y, w, h, renk) {
    var u = 7;
    kutu(g, x, y, u, 2, renk); kutu(g, x, y, 2, u, renk);
    kutu(g, x + w - u, y, u, 2, renk); kutu(g, x + w - 2, y, 2, u, renk);
    kutu(g, x, y + h - 2, u, 2, renk); kutu(g, x, y + h - u, 2, u, renk);
    kutu(g, x + w - u, y + h - 2, u, 2, renk); kutu(g, x + w - 2, y + h - u, 2, u, renk);
}
```
