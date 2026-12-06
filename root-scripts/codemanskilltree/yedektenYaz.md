# codemanskilltree.js — yedektenYaz() (satır 428)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function yedektenYaz(st, y, epoch) {
    st.setNumber(ST.puan, Math.max(0, Math.floor(Number(y.p) || 0)));
    st.setString(ST.acik, JSON.stringify(listeCoz(JSON.stringify(y.a || []))));
    st.setNumber(ST.epoch, epoch);
}
```
