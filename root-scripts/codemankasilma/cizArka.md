# codemankasilma.js — cizArka() (satır 93)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  CIZIM
// =====================================================================
function cizArka(g, p) {
    kutu(g, 0, 0, W, H, TEMA.dis);
    kutu(g, 2, 2, W - 4, H - 4, TEMA.govde);
    kutu(g, 0, 0, W, 2, TEMA.parlakKirmizi);
    kutu(g, 0, H - 2, W, 2, TEMA.parlakKirmizi);
    g.gradient(4, 4, W - 8, 27, 0xff540810, 0xff120205);
    kutu(g, 4, 31, W - 8, 1, TEMA.parlakKirmizi);
    kutu(g, 8, 8, 2, 19, TEMA.parlakKirmizi);
    yaz(g, KAYNAK_CFG.menuAdi, 14, 8, TEMA.beyaz);
    yaz(g, KAYNAK_CFG.altBaslik, 14, 19, TEMA.parlakKirmizi);
    yaz(g, kirp(ad(p), 110), W - 26, 8, TEMA.beyaz, 1);
    yaz(g, "Her 5 dakikada bir", W - 26, 19, TEMA.silik, 1);
 
    // Sol kart: paket icerigi
    cerceve(g, 8, 36, 236, 150, TEMA.cizgi, TEMA.kart);
    yaz(g, "5 DAKIKALIK PAKET", 14, 41, TEMA.beyaz);
    yaz(g, KAYNAK_CFG.paketler.length + " cesit", 238, 41, TEMA.parlakKirmizi, 1);
    for (var i = 0; i < KAYNAK_CFG.paketler.length; i++) {
        var pk = KAYNAK_CFG.paketler[i], y = 54 + i * 26;
        cerceve(g, 14, y, 24, 24, TEMA.cizgi, TEMA.koyuKutu);
        kutu(g, 42, y, 196, 24, TEMA.kartAcik);
        kutu(g, 42, y, 3, 24, pk.renk);
        yaz(g, pk.etiket, 50, y + 8, TEMA.beyaz);
        yaz(g, "x" + pk.adet, 232, y + 8, pk.renk, 1);
    }
 
    // Sag kart: sayac + bilgi
    cerceve(g, 250, 36, 142, 150, TEMA.cizgi, TEMA.kart);
    yaz(g, "SAYAC", 256, 41, TEMA.beyaz);
    yaz(g, "EVREN BILGISI", 256, 112, TEMA.parlakKirmizi);
    yaz(g, "Bu evrende tas ve", 256, 126, TEMA.soluk);
    yaz(g, "odun yok. Her 5 dk", 256, 138, TEMA.soluk);
    yaz(g, "odun, tas, komur,", 256, 150, TEMA.soluk);
    yaz(g, "demir ve elmas al.", 256, 162, TEMA.soluk);
}
```
