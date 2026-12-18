# doom.js — blastAdim() (satır 4129)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function blastAdim(c, p, r, w)
{
    if (!r.blast) return;

    var gecen = r.t - r.blast.t0;
    var guc = sinirla(gecen / CFG.blastSarj, 0, 1);
    var el = elKonum(p, 1);

    if (r.t % 2 === 0)
    {
        kure(w, guc >= 1 ? RENK.beyaz : RENK.turkuaz, el, 0.1 + guc * 0.28, 4 + Math.round(guc * 8));
        fxSarj(p, r, w, el, guc);
        par(w, "endRod", el.x, el.y, el.z, 1, 0.2, 0.2, 0.2, 0.01);
    }

    if (gecen === CFG.blastSarj)
    {
        try { p.playStaticSound("block.note.pling", 0.6, 1.8); } catch (err) {}
    }

    // Cok uzun tutulursa kendiliginden cikar
    if (gecen > CFG.blastSarj + 80) blastBirak(p, r);
}
```
