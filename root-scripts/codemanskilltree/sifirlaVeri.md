# codemanskilltree.js — sifirlaVeri() (satır 1952)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  YONETICI / ODUL / SIFIRLAMA
// =====================================================================
function sifirlaVeri(c, p, puan) {
    var st = p.getStates();
    st.setNumber(ST.puan, Math.max(0, Math.floor(puan)));
    st.setString(ST.acik, '["kok"]');
    st.setString(ST.sec, "");
    efektleriKaldir(p);
    yedekYaz(c, p, veriOku(p));
}
```
