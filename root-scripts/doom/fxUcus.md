# doom.js — fxUcus() (satır 1825)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxUcus(p, r, w)
{
    // Ayaklarin altinda iki roket alevi (oyuncuya bagli) + ara sira duman
    var a = r.ucusKademe > 0 ? 0.75 : 0.55;

    fxVarlik(p, fxResim("fx_alev.png", FXR.turkuaz, { s: 0.7 + r.ucusKademe * 0.15, alfa: a }), 4, 0.15, -0.25, 0, false);
    fxVarlik(p, fxResim("fx_alev.png", FXR.turkuaz, { s: 0.7 + r.ucusKademe * 0.15, alfa: a }), 4, -0.15, -0.25, 0, false);
    fxVarlik(p, fxResim("fx_kure.png", FXR.beyaz, { s: 0.35 }), 4, 0, -0.05, 0, false);
}
```
