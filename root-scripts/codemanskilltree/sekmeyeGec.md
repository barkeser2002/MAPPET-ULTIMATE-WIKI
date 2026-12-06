# codemanskilltree.js — sekmeyeGec() (satır 1788)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekmeyeGec(uc, p, L, v, o, k) {
    if (onbellekOku(p).hud) atmosfer(p, k);
    o.eskiSekme = v.sekme;
    v.sekme = k;
    stYaz(p, ST.sekme, k);
    if (!gorunum(L, k).byId[v.sec]) { v.sec = ilkSecim(k, v); stYaz(p, ST.sec, v.sec); }
    o.agac = 1; o.secim = 1; o.detay = 1;
    guncelle(uc, p, L, v, o);
}
```
