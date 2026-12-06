# codemanskilltree.js — sStr() (satır 336)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function sStr(st, k, d) {
    try {
        if (!st || !st.has(k)) return d;
        var v = st.getString(k);
        if (v === null || v === undefined) return d;
        v = String(v);
        return (v === "" || v === "null" || v === "undefined") ? d : v;
    } catch (e) { return d; }
}
```
