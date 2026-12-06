# codemanbilgisayar.js — haberleriAl() (satır 741)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HABERLER (global)
// =====================================================================
function haberleriAl() {
    var arr = yukle("pc_news_global", null);
    if (!diziMi(arr)) return [];
    var goc = false;
    // eski surumun ornek haberleri (n_1..n_5) kaldirildi: haber akisi bos baslar
    var temiz = [];
    for (var o = 0; o < arr.length; o++) { if (arr[o] && /^n_[1-5]$/.test(str(arr[o].id))) goc = true; else temiz.push(arr[o]); }
    arr = temiz;
    for (var i = 0; i < arr.length; i++) {
        var h = arr[i];
        if (!h.id) h.id = "n_old_" + i;
        h.kategori = kategoriDuzelt(h.kategori);
        if (typeof h.ts !== "number") h.ts = nowMs() - i * 60000;
        if (!h.baslik) h.baslik = "Sunucu Haberi";
        if (h.detay === undefined || h.detay === null) h.detay = "";
    }
    if (goc) kaydet("pc_news_global", arr);
    return arr;
}
```
