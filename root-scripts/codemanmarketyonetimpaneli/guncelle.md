# codemanmarketyonetimpaneli.js — guncelle() (satır 260)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function guncelle(uc, p, veri, slotlarHepsi) {
    var idx = SECIM[ad(p)] || 0;
    yenidenCiz(uc, "ky_detay", function (g) { cizDetay(g, p, veri); });
    yenidenCiz(uc, "ky_durum", function (g) { cizDurum(g, p); });
    onizleme(uc.get("ky_item"), veri.slotlar[idx]);
    if (slotlarHepsi) { for (var i = 0; i < SLOT.length; i++) slotButonu(uc.get("ky_s" + i), veri.slotlar[i], i === idx); }
    else slotButonu(uc.get("ky_s" + idx), veri.slotlar[idx], true);
}
```
