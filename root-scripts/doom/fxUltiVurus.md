# doom.js — fxUltiVurus() (satır 1810)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hukum iner: gokten dev simsek sutunu, cift patlama, yayilan sok dalgalari
function fxUltiVurus(r, w, k, m)
{
    for (var h = 0; h < 4; h++)
    {
        var q = nokta(k.x, k.y + 2 + h * 3.6, k.z);

        fxYer(w, fxResim("fx_simsek.png", FXR.beyaz, { s: 4 }), 5, q);
        fxYer(w, fxResim("fx_simsek.png", FXR.yesil, { s: 5.2, alfa: 0.8 }), 8, q);
    }

    fxPatlama(r, w, m, CFG.ultiAlan * 0.6, FXR.yesil);
    fxDalga(r, w, nokta(k.x, k.y + 0.15, k.z), "fx_sok.png", FXR.beyaz, 1, CFG.ultiAlan * 1.6, 10, true);
    fxSira(r, 4, function (ww) { fxPatlama(r, ww, nokta(k.x, k.y + 0.5, k.z), CFG.ultiAlan * 0.4, FXR.turkuaz); });
}
```
