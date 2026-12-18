# doom.js — fxPortal() (satır 1730)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxPortal(r, w, pt, cift, renk)
{
    var yaw = Math.round(yawAl(pt.nx, pt.nz));
    var s = CFG.portalYaricap * 2.3;

    fxYer(w, fxResim("fx_girdap.png", renk, { bb: false, s: s, r: [0, -yaw, 0], don: r.t * 18, alfa: cift ? 0.95 : 0.4 }), 5, pt);
    fxYer(w, fxResim("fx_halka.png", FXR.beyaz, { bb: false, s: s * 1.05, r: [0, -yaw, 0], alfa: cift ? 0.9 : 0.4 }), 5, pt);

    if (cift && r.t % 8 === 0) fxIsik(w, pt, 10, 10);
}
```
