# dovus.js — gs() (satır 57)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function gs(s, k) { try { var v = s.getString(k); return (v === null || v === undefined) ? "" : String(v); } catch (e) { return ""; } }
```
