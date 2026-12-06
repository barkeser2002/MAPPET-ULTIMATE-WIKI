# codemanmarket.js — yenidenCiz() (satır 287)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function yenidenCiz(uc, id, fn) {
    var g = uc.get(id);
    if (!g) return;
    g.removeAll();
    fn(g);
}
```
