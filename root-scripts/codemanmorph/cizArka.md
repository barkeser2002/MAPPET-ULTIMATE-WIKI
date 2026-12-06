# codemanmorph.js — cizArka() (satır 140)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  CIZIM
// =====================================================================
function cizArka(g, p) {
    kutu(g, 0, 0, W, H, RENK.dis);
    kutu(g, 2, 2, W - 4, H - 4, RENK.govde);
    kutu(g, 0, 0, W, 2, RENK.acikKirmizi);
    kutu(g, 0, H - 2, W, 2, RENK.acikKirmizi);
    g.gradient(4, 4, W - 8, 27, 0xff590a0e, 0xff120305);
    kutu(g, 4, 31, W - 8, 1, RENK.acikKirmizi);
    kutu(g, 8, 8, 2, 19, RENK.acikKirmizi);
    yaz(g, kirp(CONFIG.sunucu, 230), 14, 8, RENK.beyaz);
    yaz(g, "MORPH SECIM MENUSU (SKIN ZORUNLU)", 14, 19, RENK.acikKirmizi);
    yaz(g, kirp(ad(p), 110), W - 26, 8, RENK.beyaz, 1);
    yaz(g, "1 BEDEN  >  2 SKIN", W - 26, 19, RENK.silik, 1);
 
    cerceve(g, 8, 36, 196, 140, RENK.cizgi, RENK.kart);
    yaz(g, "01 / BEDEN", 14, 41, RENK.beyaz);
    cerceve(g, 210, 36, 198, 140, RENK.cizgi, RENK.kart);
    yaz(g, "02 / GORUNUM", 216, 41, RENK.beyaz);
    yaz(g, "SKIN LINKI (ZORUNLU)", 10, 180, RENK.acikKirmizi);
}
```
