# doom.js — fxLanet() (satır 1753)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxLanet(r, w, L, yr, gecen)
{
    var q = nokta(L.x, L.y + 0.06, L.z);

    fxCember(w, q, yr, FXR.mor, gecen * 4, 10, "fx_lanet.png");
    fxCember(w, nokta(q.x, q.y + 0.02, q.z), yr * 1.08, FXR.koyu, -gecen * 3, 10, "fx_halka.png");

    if (gecen % 20 === 0) fxParcacik(w, nokta(q.x, q.y + 0.4, q.z), fxResim("fx_duman.png", 0xaa3a1a55, { s: 0.9 }), { adet: 5, dx: yr, dy: 1.6, dz: yr, omur: 24, solma: 14 });
}
```
