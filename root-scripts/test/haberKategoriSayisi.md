# test.js — haberKategoriSayisi() (satır 2519)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HABERLER
// =====================================================================
function haberKategoriSayisi(kat, arr) {
    if (kat === "Tumu") return arr.length;
    var n = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i].kategori === kat) n++;
    return n;
}
```
