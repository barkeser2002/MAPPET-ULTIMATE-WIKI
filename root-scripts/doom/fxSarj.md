# doom.js — fxSarj() (satır 1680)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxSarj(p, r, w, el, guc)
{
    fxYer(w, fxResim("fx_kure.png", guc >= 1 ? FXR.beyaz : FXR.turkuaz, { s: 0.35 + guc * 0.9 }), 3, el);

    if (r.t % 4 === 0) fxYer(w, fxResim("fx_halka.png", FXR.turkuaz, { s: 0.5 + guc * 0.8, don: r.t * 25 }), 4, el);
    if (r.t % 6 === 0) fxParcacik(w, el, fxResim("fx_kure.png", FXR.turkuaz, { s: 0.12 }), { adet: 4, dx: 1.2, dy: 1.2, dz: 1.2, omur: 8, hareket: "in" });
}
```
