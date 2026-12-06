# codemanmorph.js — temizle() (satır 72)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function temizle(v) { return String(v === null || v === undefined ? "" : v).replace(/^\s+|\s+$/g, ""); }
```
