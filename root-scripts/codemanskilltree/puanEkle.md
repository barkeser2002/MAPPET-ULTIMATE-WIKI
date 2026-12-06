# codemanskilltree.js — puanEkle() (satır 2004)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function puanEkle(c, hedef, miktar) {
    hazirla(c, hedef);
    var v = veriOku(hedef);
    v.puan = Math.max(0, v.puan + miktar);
    veriYaz(c, hedef, v);
    arayuzAciksaYenile(c, hedef);
    return v.puan;
}
```
