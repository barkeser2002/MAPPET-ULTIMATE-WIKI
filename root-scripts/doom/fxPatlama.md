# doom.js — fxPatlama() (satır 1613)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Patlama: beyaz flas, iki sok dalgasi, kivilcim, duman, isik
function fxPatlama(r, w, q, yr, renk)
{
    renk = renk || FXR.turkuaz;
    fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: yr * 1.6 }), 3, q);
    fxYer(w, fxResim("fx_kure.png", renk, { s: yr * 2.6, alfa: 0.8 }), 5, q);
    fxDalga(r, w, nokta(q.x, q.y - 0.3, q.z), "fx_sok.png", renk, 0.4, yr * 1.5, 6, true);
    fxDalga(r, w, q, "fx_halka.png", FXR.beyaz, 0.3, yr * 1.1, 4, false);
    fxParcacik(w, q, fxResim("fx_kivilcim.png", renk, { s: 0.35 }), { adet: 14, dx: yr * 1.4, dy: yr, dz: yr * 1.4, omur: 10, solma: 6 });
    fxParcacik(w, q, fxResim("fx_duman.png", FXR.duman, { s: 1.3 }), { adet: 6, dx: yr, dy: yr * 0.8, dz: yr, omur: 26, solma: 18, hareket: "out" });
    fxIsik(w, q, 15, 6);
}
```
