# doom.js — fxBolt() (satır 1741)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxBolt(w, el, son, vurdu)
{
    fxYer(w, fxResim("fx_rune.png", FXR.yesil, { s: 0.7 }), 3, el);
    fxCizgi(w, el, son, FXR.yesil, 0.3, 3, 1.4);

    if (vurdu)
    {
        fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: 1.2 }), 3, son);
        fxParcacik(w, son, fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.22 }), { adet: 6, dx: 0.8, dy: 0.8, dz: 0.8, omur: 6 });
    }
}
```
