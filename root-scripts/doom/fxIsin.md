# doom.js — fxIsin() (satır 1763)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxIsin(p, r, w, bas, son, parcalar, gecen)
{
    for (var i = 0; i < parcalar.length; i++)
    {
        fxCizgi(w, parcalar[i][0], parcalar[i][1], FXR.yesil, 0.55, 3, 1.1);
        fxCizgi(w, parcalar[i][0], parcalar[i][1], FXR.beyaz, 0.22, 3, 1.6);
    }

    fxYer(w, fxResim("fx_kure.png", FXR.beyaz, { s: 0.9 }), 3, bas);
    fxYer(w, fxResim("fx_kivilcim.png", FXR.yesil, { s: 1.3, don: gecen * 30 }), 3, son);

    if (gecen % 4 === 0) fxParcacik(w, son, fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.2 }), { adet: 5, dx: 0.9, dy: 0.9, dz: 0.9, omur: 6 });
    if (gecen % 6 === 0) fxIsik(w, son, 12, 7);
}
```
