# doom.js — patlat() (satır 4201)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function patlat(p, r, w, q, guc)
{
    var yr = ara(CFG.blastYaricap[0], CFG.blastYaricap[1], guc);
    var hasar = ara(CFG.blastHasar[0], CFG.blastHasar[1], guc);
    var L = cevre(p, r, w, q, yr);

    for (var i = 0; i < L.length; i++)
    {
        vur(p, r, L[i].e, hasar * (1 - 0.6 * L[i].u / yr));
        it(L[i].e, q, 0.5 + guc * 0.7, 0.35);
    }

    if (CFG.blastBlokKir)
    {
        try { w.explode(p, q.x, q.y, q.z, 1.5 + guc * 2, false, true); } catch (err) {}
    }

    patlamaFx(w, q, yr, RENK.turkuaz);
    fxPatlama(r, w, q, yr, FXR.turkuaz);
    par(w, guc > 0.6 ? "hugeexplosion" : "largeexplode", q.x, q.y, q.z, 1, 0, 0, 0, 0);
    efekt(w, "patlama", q, 0.6 + guc * 0.4, 1.2 - guc * 0.35);
}
```
