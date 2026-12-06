# codemanbilgisayar.js — parilti() (satır 1339)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function parilti(L, cx, cy, r, renk, guc) {
    var a = guc || 0x22;
    daire(L, cx, cy, r, alfa(renk, R(a * 0.35)), 4);
    daire(L, cx, cy, R(r * 0.7), alfa(renk, R(a * 0.5)), 3);
    daire(L, cx, cy, R(r * 0.45), alfa(renk, a), 2);
}
```
