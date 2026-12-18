# doom.js — fxBlink() (satır 1656)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxBlink(p, r, w, eski, yeni)
{
    // Cikis: iceri cokme; varis: flas + dik halka + kivilcim
    fxParcacik(w, eski, fxResim("fx_kure.png", FXR.yesil, { s: 0.3 }), { adet: 16, dx: 1.6, dy: 1.6, dz: 1.6, omur: 8, solma: 4, hareket: "in" });
    fxYer(w, fxResim("fx_kure.png", FXR.yesil, { s: 2.2, alfa: 0.7 }), 3, eski);
    fxCizgi(w, eski, yeni, FXR.turkuaz, 0.35, 4, 1.5);
    fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: 1.8 }), 3, yeni);
    fxDalga(r, w, yeni, "fx_halka.png", FXR.yesil, 0.3, 2.2, 5, false, Number(p.getYaw()));
    fxDalga(r, w, nokta(yeni.x, yeni.y - 0.85, yeni.z), "fx_sok.png", FXR.turkuaz, 0.3, 2, 5, true);
    fxParcacik(w, yeni, fxResim("fx_kivilcim.png", FXR.turkuaz, { s: 0.3 }), { adet: 12, dx: 1.5, dy: 1.5, dz: 1.5, omur: 8 });
    fxIsik(w, yeni, 12, 6);
}
```
