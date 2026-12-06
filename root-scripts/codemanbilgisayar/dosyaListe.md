# codemanbilgisayar.js — dosyaListe() (satır 2357)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  DOSYALAR
// =====================================================================
function dosyaListe(p, st) {
    var arr = dosyalarAl(p);
    var q = lk(trAscii(trim(st.dara)));
    if (!q) return dosyaCocuklar(arr, st.dk);
    var out = [];
    for (var i = 0; i < arr.length; i++) if (lk(trAscii(arr[i].ad)).indexOf(q) >= 0 || (arr[i].tur !== "folder" && lk(trAscii(arr[i].icerik)).indexOf(q) >= 0)) out.push(arr[i]);
    return dosyaSirala(out);
}
```
