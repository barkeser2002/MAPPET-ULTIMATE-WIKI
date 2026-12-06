# codemandeath.js — serbestBirak() (satır 259)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function serbestBirak(p, h) {
    var oyuncu = ad(p);
    if (oyuncu) delete AKTIF[oyuncu];
    sSet(p, S_KALAN, "0");
    sSet(p, S_BITIS, "0");
    korlukKaldir(p);
 
    var don = (h && h.don) || donOku(p);
    if (don && h && h.don && h.don.guvensiz && h.dogma) don = h.dogma;
    donYaz(p, null);
    if (don) {
        var y = Math.max(1, don.y);
        isinla(p, don.x, y, don.z, don.dim);
        gecisEfekti(p, don.x, y, don.z);
    } else {
        try { p.setFallDistance(0); } catch (e) {}
        titleTemizle(p);
    }
}
```
