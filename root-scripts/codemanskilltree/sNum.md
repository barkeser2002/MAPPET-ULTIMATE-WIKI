# codemanskilltree.js — sNum() (satır 329)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function sNum(st, k, d) {
    try {
        if (!st || !st.has(k)) return d;
        var v = Number(st.getNumber(k));
        return isNaN(v) ? d : v;
    } catch (e) { return d; }
}
```
