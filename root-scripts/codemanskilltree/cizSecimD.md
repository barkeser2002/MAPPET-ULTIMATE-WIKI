# codemanskilltree.js — cizSecimD() (satır 1329)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizSecimD(g, L, v) {
    var P = gorunum(L, v.sekme).byId[v.sec];
    if (!P) return;
    if (P.s < 12) { cizSecimV3(g, L, v); return; }
    resimM(g, "ui/secim", P.x, P.y, R(P.s * 1.45 * 1.32), BEYAZ);
}
```
