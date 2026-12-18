# doom.js — fxSok() (satır 1669)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxSok(w, a, b, ilk)
{
    // Elektrik arki: parlak dugumler + uc noktada flas
    fxCizgi(w, a, b, FXR.mavi, 0.28, 3, 0.9);
    fxYer(w, fxResim("fx_kivilcim.png", FXR.beyaz, { s: 1.4 }), 3, b);
    fxYer(w, fxResim("fx_kure.png", FXR.mavi, { s: 1.6, alfa: 0.8 }), 4, b);
    fxParcacik(w, b, fxResim("fx_kivilcim.png", FXR.turkuaz, { s: 0.25 }), { adet: 8, dx: 1, dy: 1, dz: 1, omur: 6, solma: 4 });

    if (ilk) fxIsik(w, b, 11, 4);
}
```
