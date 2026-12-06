# codemandeath.js — hapsiBaslat() (satır 163)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HAPIS DONGUSU
// =====================================================================
function hapsiBaslat(c, p, kalanMs, dakika) {
    var oyuncu = ad(p);
    if (!oyuncu) return;
    var don = donOku(p);
    var h = {
        kimlik: Date.now() + Math.random(),
        kalanMs: kalanMs,
        son: Date.now(),
        dakika: dakika,
        adim: 0,
        don: don,
        hx: don ? don.x : 0,
        hy: (don ? don.y : 64) + HAPIS_CFG.yukseklikFarki,
        hz: don ? don.z : 0,
        hdim: don ? don.dim : boyut(p),
        dogmaKaydedildi: false
    };
    AKTIF[oyuncu] = h;
    sSet(p, S_KALAN, Math.ceil(kalanMs));
    sSet(p, S_DAKIKA, dakika);
    dongu(c, oyuncu, h.kimlik);
}
```
