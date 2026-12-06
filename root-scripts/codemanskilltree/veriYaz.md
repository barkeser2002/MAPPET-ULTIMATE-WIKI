# codemanskilltree.js — veriYaz() (satır 398)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriYaz(c, p, v) {
    var st = p.getStates();
    st.setNumber(ST.puan, v.puan);
    st.setString(ST.acik, JSON.stringify(v.liste));
    yedekYaz(c, p, v);
}
```
