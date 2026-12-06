# codemanskilltree.js — resim() (satır 1128)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function resim(g, yol, x, y, w, h, renk) {
    w = R(w); h = R(h);
    if (w < 1 || h < 1) return;
    g.image(D(yol), R(x), R(y), w, h, w, h, renk === undefined ? BEYAZ : renk);
}
```
