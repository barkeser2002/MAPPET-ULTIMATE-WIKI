# codemanmarket.js — cizDetay() (satır 195)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizDetay(g, p, veri) {
    var idx = SECIM[ad(p)] || 0, s = veri.slotlar[idx], para = zumrutSay(p);
    yaz(g, "SLOT #" + (idx + 1), 402, 41, TEMA.parlakMor, 1);
    if (!s.dolu) {
        yaz(g, "Bu slot su an bos.", 260, 60, TEMA.soluk);
        yaz(g, "Baska bir slot sec.", 260, 72, TEMA.silik);
        return;
    }
    yaz(g, kirp(s.ad, 142), 260, 58, TEMA.beyaz);
    yaz(g, "Paket: x" + s.adet, 260, 70, TEMA.silik);
    yaz(g, "Fiyat", 228, 92, TEMA.silik);
    yaz(g, s.fiyat + " Elmas", 400, 92, TEMA.zumrut, 1);
    yaz(g, "Stok", 228, 106, TEMA.silik);
    yaz(g, s.stok > 0 ? s.stok + " adet" : "TUKENDI", 400, 106, s.stok > 0 ? TEMA.parlakMor : TEMA.hata, 1);
    yaz(g, "Sende", 228, 120, TEMA.silik);
    yaz(g, para + " Elmas", 400, 120, para >= s.fiyat ? TEMA.zumrut : TEMA.hata, 1);
    kutu(g, 226, 134, 176, 1, TEMA.cizgi);
    var d = s.stok <= 0 ? "Stok tukendi" : (para >= s.fiyat ? "Satin alinabilir" : "Yetersiz elmas (" + (s.fiyat - para) + " eksik)");
    yaz(g, d, 314, 144, s.stok > 0 && para >= s.fiyat ? TEMA.zumrut : TEMA.hata, 0.5);
}
```
