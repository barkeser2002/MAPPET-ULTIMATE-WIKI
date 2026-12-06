# codemanbilgisayar.js — kategoriSil() (satır 811)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kategoriSil(ad) {
    var a = kategoriler(), out = [], l = lk(ad), n = 0;
    for (var i = 0; i < a.length; i++) { if (lk(a[i]) === l) n++; else out.push(a[i]); }
    if (!n) return false;
    kaydet("pc_haber_kat", out);
    ONB["pc_haber_kat#k"] = out;
    return true;
}
```
