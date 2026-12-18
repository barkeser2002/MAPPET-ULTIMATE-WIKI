# doom.js — fxKalkanVurus() (satır 1701)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxKalkanVurus(r, w, q)
{
    fxYer(w, fxResim("fx_kalkan.png", FXR.beyaz, { s: 1.4, alfa: 0.9 }), 3, q);
    fxParcacik(w, q, fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.25 }), { adet: 6, dx: 0.8, dy: 0.8, dz: 0.8, omur: 6 });
}
```
