# codemanskilltree.js — veriYazi() (satır 2000)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriYazi(c, k) {
    try { var v = c.getValue(k); return v === null || v === undefined ? "" : String(v); } catch (e) { return ""; }
}
```
