# codemanmarket.js — guncelle() (satır 294)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function guncelle(c, uc, p, veri, eskiSecim) {
    var oyuncu = ad(p), idx = SECIM[oyuncu] || 0;
    GORULEN[oyuncu] = imza(veri.slotlar[idx]);
    yenidenCiz(uc, "km_ust", function (g) { cizUst(g, p); });
    yenidenCiz(uc, "km_detay", function (g) { cizDetay(g, p, veri); });
    yenidenCiz(uc, "km_durum", function (g) { cizDurum(g, p); });
    onizleme(uc.get("km_item"), veri.slotlar[idx]);
    if (eskiSecim === undefined) {
        for (var i = 0; i < SLOT.length; i++) slotButonu(uc.get("km_s" + i), veri.slotlar[i], i === idx);
    } else if (eskiSecim !== idx) {
        slotButonu(uc.get("km_s" + eskiSecim), veri.slotlar[eskiSecim], false);
        slotButonu(uc.get("km_s" + idx), veri.slotlar[idx], true);
    }
    alButonu(uc.get("km_al"), p, veri);
}
```
