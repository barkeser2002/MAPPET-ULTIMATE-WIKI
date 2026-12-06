# codemandeath.js — giris() (satır 317)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function giris(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var oyuncu = ad(p);
    if (!oyuncu || AKTIF[oyuncu]) return;
 
    var kalan = sNum(p, S_KALAN);
    if (!(kalan > 0)) {
        // Eski surumden kalan hapis (bitis zamani ile)
        var bitis = sNum(p, S_BITIS);
        if (bitis > 0) {
            kalan = bitis - Date.now();
            sSet(p, S_BITIS, "0");
            if (!(kalan > 0)) { serbestBirak(p, null); return; }
        }
    }
    if (kalan > 0) {
        hapsiBaslat(c, p, kalan, sNum(p, S_DAKIKA) || Math.ceil(kalan / 60000));
        korlukVer(p, kalan / 1000);
    }
}
```
