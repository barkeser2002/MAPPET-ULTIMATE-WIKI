# codemanskilltree.js — arayuzAciksaYenile() (satır 1961)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function arayuzAciksaYenile(c, p) {
    var uc = acikArayuz(p);
    if (!uc) return;
    try {
        var v = veriOku(p), L = duzenOku(p);
        if (!gorunum(L, v.sekme).byId[v.sec]) v.sec = ilkSecim(v.sekme, v);
        guncelle(uc, p, L, v, { ust: 1, agac: 1, secim: 1, detay: 1, sekme: 1 });
    } catch (e) {}
}
```
