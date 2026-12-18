# doom.js — fxBotCagir() (satır 1713)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxBotCagir(r, w, yer)
{
    var q = nokta(yer.x, yer.y + 0.05, yer.z);

    fxCember(w, q, 1.4, FXR.yesil, 0, 40);
    fxYer(w, fxResim("fx_simsek.png", FXR.yesil, { s: 4, p: [0, 1.6, 0] }), 6, q);
    fxDalga(r, w, q, "fx_sok.png", FXR.turkuaz, 0.3, 2.5, 6, true);
    fxParcacik(w, nokta(q.x, q.y + 1, q.z), fxResim("fx_kivilcim.png", FXR.yesil, { s: 0.3 }), { adet: 12, dx: 1.2, dy: 2.2, dz: 1.2, omur: 12 });
    fxIsik(w, nokta(q.x, q.y + 1, q.z), 13, 12);
}
```
