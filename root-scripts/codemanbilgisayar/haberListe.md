# codemanbilgisayar.js — haberListe() (satır 2736)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HABERLER
// =====================================================================
function haberListe(st) {
    var arr = haberleriAl(), out = [];
    if (st.hk !== "Tumu" && !kategoriVarMi(st.hk)) st.hk = "Tumu";
    for (var i = 0; i < arr.length; i++) if (st.hk === "Tumu" || lk(arr[i].kategori) === lk(st.hk)) out.push(arr[i]);
    out.sort(function (a, b) { return b.ts - a.ts; });
    return out;
}
```
