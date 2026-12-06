# codemanmarket.js — idOf() (satır 125)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function idOf(s) { try { return (s && !s.isEmpty()) ? String(s.getItem().getId()) : ""; } catch (e) { return ""; } }
```
