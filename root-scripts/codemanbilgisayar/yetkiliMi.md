# codemanbilgisayar.js — yetkiliMi() (satır 431)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(p) {
    var ad = lk(pName(p));
    for (var i = 0; i < CONFIG.yetkililer.length; i++) if (lk(CONFIG.yetkililer[i]) === ad) return true;
    var ek = yukle("pc_yetkililer", null);
    if (diziMi(ek)) for (var j = 0; j < ek.length; j++) if (lk(ek[j]) === ad) return true;
    return false;
}
```
