# doom.js — fxModAc() (satır 1646)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Yeteneklere ozel sahneler ---
function fxModAc(p, r, w)
{
    var q = konum(p);

    fxCember(w, nokta(q.x, q.y + 0.05, q.z), 2.2, FXR.yesil, 0, 30);
    fxDalga(r, w, nokta(q.x, q.y + 0.1, q.z), "fx_sok.png", FXR.yesil, 0.5, 4, 8, true);
    fxParcacik(w, nokta(q.x, q.y + 1, q.z), fxResim("fx_kure.png", FXR.yesil, { s: 0.25 }), { adet: 6, sure: 10, siklik: 2, dx: 1.5, dy: 2.5, dz: 1.5, omur: 16, hareket: "in" });
    fxIsik(w, nokta(q.x, q.y + 1, q.z), 12, 20);
}
```
