# sez.js — getStr() (satır 69)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function getStr(k) { try { var v = mappet.get(k); return (v === null || v === undefined) ? "" : String(v); } catch (e) { return ""; } }
```
