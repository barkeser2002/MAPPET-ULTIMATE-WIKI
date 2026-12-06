# codemanskilltree.js — cerceve() (satır 854)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cerceve(g, x, y, w, h, kenar, dolgu) {
    kutu(g, x, y, w, h, kenar);
    kutu(g, x + 1, y + 1, w - 2, h - 2, dolgu);
}
```
