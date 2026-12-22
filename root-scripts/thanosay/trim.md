# thanosay.js — trim() (satır 57)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) { return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, ""); }
```
