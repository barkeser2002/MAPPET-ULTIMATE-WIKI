# guctasi.js — trim() (satır 58)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) { return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, ""); }
```
