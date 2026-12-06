# codemanskilltree.js — cizSecimV3() (satır 1005)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizSecimV3(g, L, v) {
    var P = gorunum(L, v.sekme).byId[v.sec];
    if (!P) return;
    var s = P.s + (P.s >= 16 ? 8 : 6), x = R(P.x - s / 2), y = R(P.y - s / 2);
    var b = Math.max(3, Math.floor(s / 4)), c = TEMA.altin2;
    kutu(g, x, y, b, 1, c); kutu(g, x, y, 1, b, c);
    kutu(g, x + s - b, y, b, 1, c); kutu(g, x + s - 1, y, 1, b, c);
    kutu(g, x, y + s - 1, b, 1, c); kutu(g, x, y + s - b, 1, b, c);
    kutu(g, x + s - b, y + s - 1, b, 1, c); kutu(g, x + s - 1, y + s - b, 1, b, c);
}
```
