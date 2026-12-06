# codemanskilltree.js — veriSayi() (satır 1997)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriSayi(c, k, d) {
    try { var v = Number(c.getValue(k)); return isNaN(v) || v === 0 ? d : v; } catch (e) { return d; }
}
```
