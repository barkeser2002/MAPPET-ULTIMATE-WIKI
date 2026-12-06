# codemanskilltree.js — stYaz() (satır 413)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function stYaz(p, k, deger) {
    try {
        var st = p.getStates();
        if (sStr(st, k, null) !== deger) st.setString(k, deger);
    } catch (e) {}
}
```
