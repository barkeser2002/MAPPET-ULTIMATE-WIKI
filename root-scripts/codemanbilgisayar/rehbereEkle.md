# codemanbilgisayar.js — rehbereEkle() (satır 494)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function rehbereEkle(p) {
    var r = rehberAl();
    var ad = pName(p), l = lk(ad);
    var e = r[l];
    var n = nowMs();
    // ayni oturumda tekrar tekrar yazmamak icin 10 dk esigi
    if (e && e[0] === ad && n - Number(e[1]) < 600000) return;
    r[l] = [ad, n];
    kaydet("pc_rehber", r);
}
```
