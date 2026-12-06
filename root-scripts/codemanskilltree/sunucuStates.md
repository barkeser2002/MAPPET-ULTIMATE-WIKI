# codemanskilltree.js — sunucuStates() (satır 253)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function sunucuStates(c) { try { var s = c.getServer(); return s ? s.getStates() : null; } catch (e) { return null; } }
```
