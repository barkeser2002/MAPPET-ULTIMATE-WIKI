# codemanskilltree.js — dugumBul() (satır 789)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugumBul(L, sekme, px, py) {
    var G = gorunum(L, sekme), pad = sekme === "harita" ? 4 : 3, en = null, enD = 1e9;
    for (var i = 0; i < G.liste.length; i++) {
        var o = G.liste[i], h = o.s / 2 + pad;
        var dx = Math.abs(px - o.x), dy = Math.abs(py - o.y);
        if (dx <= h && dy <= h && dx + dy < enD) { enD = dx + dy; en = o; }
    }
    return en;
}
```
