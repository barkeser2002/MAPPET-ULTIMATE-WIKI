# codemanmarketyonetimpaneli.js — cizArka() (satır 162)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  CIZIM
// =====================================================================
function cizArka(g, p) {
    kutu(g, 0, 0, W, H, TEMA.dis);
    kutu(g, 2, 2, W - 4, H - 4, TEMA.govde);
    kutu(g, 0, 0, W, 2, TEMA.parlakMor);
    kutu(g, 0, H - 2, W, 2, TEMA.parlakMor);
    g.gradient(4, 4, W - 8, 27, 0xff3c096c, 0xff0c0418);
    kutu(g, 4, 31, W - 8, 1, TEMA.parlakMor);
    kutu(g, 8, 8, 2, 19, TEMA.parlakMor);
    yaz(g, PANEL_CFG.marketAdi, 14, 8, TEMA.beyaz);
    yaz(g, PANEL_CFG.altBaslik, 14, 19, TEMA.uyari);
    yaz(g, "Yonetici: " + kirp(ad(p), 100), W - 26, 8, TEMA.beyaz, 1);
    yaz(g, "Degisiklikler aninda kaydedilir", W - 26, 19, TEMA.silik, 1);

    cerceve(g, 8, 36, 206, 160, TEMA.cizgi, TEMA.kart);
    yaz(g, "GECE SLOTLARI", 14, 41, TEMA.beyaz);
    cerceve(g, 220, 36, 188, 160, TEMA.cizgi, TEMA.kart);
    yaz(g, "SECILI SLOT", 226, 41, TEMA.beyaz);
    cerceve(g, 226, 54, 28, 28, TEMA.cizgiParlak, TEMA.koyuKutu);
}
```
