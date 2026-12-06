# codemanbilgisayar.js — kategoriVarMi() (satır 792)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kategoriVarMi(ad) {
    var a = kategoriler(), l = lk(ad);
    for (var i = 0; i < a.length; i++) if (lk(a[i]) === l) return a[i];
    return "";
}
```
