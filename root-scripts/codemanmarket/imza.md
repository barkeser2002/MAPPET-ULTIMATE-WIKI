# codemanmarket.js — imza() (satır 103)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function imza(s) { return s && s.dolu ? [s.id, s.meta, s.adet, s.fiyat, s.snbt || s.nbt].join("|") : ""; }
```
