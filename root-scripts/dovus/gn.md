# dovus.js — gn() (satır 58)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function gn(s, k) { try { var v = Number(s.getNumber(k)); return isNaN(v) ? 0 : v; } catch (e) { return 0; } }
```
