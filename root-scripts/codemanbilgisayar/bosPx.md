# codemanbilgisayar.js — bosPx() (satır 667)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  CIZIM VERISI  (kompakt: her piksel PALET_HARF'ten bir karakter)
// =====================================================================
function bosPx(w, h) {
    var s = "", n = w * h;
    for (var i = 0; i < n; i++) s += "7";
    return s;
}
```
