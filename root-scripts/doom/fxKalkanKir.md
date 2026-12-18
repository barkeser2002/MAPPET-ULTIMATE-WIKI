# doom.js — fxKalkanKir() (satır 1707)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxKalkanKir(r, w, q, yr)
{
    fxPatlama(r, w, q, yr, FXR.yesil);
    fxParcacik(w, q, fxResim("fx_kalkan.png", FXR.yesil, { s: 0.5, alfa: 0.8 }), { adet: 10, dx: yr * 1.5, dy: yr, dz: yr * 1.5, omur: 14, hareket: "drop" });
}
```
