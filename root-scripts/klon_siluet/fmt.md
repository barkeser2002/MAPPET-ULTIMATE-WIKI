# klon_siluet.js — fmt() (satır 537)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function fmt(v, dec) { return dec > 0 ? Number(v).toFixed(dec) : String(Math.round(v)); }
```
