# athenaarena.js — trim() (satır 68)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) { return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, ""); }
```
