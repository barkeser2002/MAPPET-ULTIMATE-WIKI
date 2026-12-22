# Titanpoweramasyali.js — act_pg() (satır 813)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_pg(X, a) { X.v.pn[a[1]] = Math.max(0, (X.v.pn[a[1]] || 0) + (a[2] === "n" ? 1 : -1)); }
```
