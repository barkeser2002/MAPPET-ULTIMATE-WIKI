# test.js — galeriYukle() (satır 2383)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriYukle(p, id) {
    var g = galeriBul(p, id);
    if (!g) return false;
    undoPush(p, tuvalAl(p));
    tuvalYaz(p, klonGrid(g.grid));
    ss(p, "pc_paint_baslik", g.ad);
    return true;
}
```
