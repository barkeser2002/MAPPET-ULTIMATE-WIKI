# codemanbilgisayar.js — ayarlarAl() (satır 465)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayarlarAl(p) {
    var a = yukle("pc_ayar_" + lk(pName(p)), null);
    if (!a || typeof a !== "object") { a = varsayilanAyar(); ONB["pc_ayar_" + lk(pName(p))] = a; }
    var v = varsayilanAyar();
    for (var k in v) if (v.hasOwnProperty(k) && (a[k] === undefined || a[k] === null || typeof a[k] !== typeof v[k])) a[k] = v[k];
    if (!diziMi(a.engel)) a.engel = [];
    if (!diziMi(a.fav)) a.fav = [];
    if (a.tema < 0 || a.tema >= TEMALAR.length) a.tema = 0;
    if (a.duvar < 0 || a.duvar >= DUVARLAR.length) a.duvar = 0;
    return a;
}
```
