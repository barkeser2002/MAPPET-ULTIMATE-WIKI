# codemanmarketyonetimpaneli.js — cizDetay() (satır 182)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizDetay(g, p, veri) {
    var idx = SECIM[ad(p)] || 0, s = veri.slotlar[idx];
    yaz(g, "SLOT #" + (idx + 1), 402, 41, TEMA.parlakMor, 1);
    if (s.dolu) {
        yaz(g, kirp(s.ad, 142), 260, 58, TEMA.beyaz);
        yaz(g, kirp(s.id + (s.meta ? ":" + s.meta : "") + "  x" + s.adet, 142), 260, 70, TEMA.silik);
    } else {
        yaz(g, "Bos slot.", 260, 58, TEMA.soluk);
        yaz(g, "Elindeki itemi koyabilirsin.", 260, 70, TEMA.silik);
    }
    yaz(g, "FIYAT", 228, 114, TEMA.zumrut);
    yaz(g, s.fiyat + " Zumrut", 402, 114, TEMA.zumrut, 1);
    yaz(g, "STOK", 228, 150, TEMA.parlakMor);
    yaz(g, s.stok + " adet", 402, 150, s.stok > 0 ? TEMA.parlakMor : TEMA.hata, 1);
    yaz(g, s.dolu ? (s.stok > 0 ? "Markette satista" : "Markette: stok tukendi") : "Markette gorunmuyor", 314, 184, s.dolu && s.stok > 0 ? TEMA.zumrut : TEMA.silik, 0.5);
}
```
