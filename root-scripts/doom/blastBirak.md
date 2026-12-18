# doom.js — blastBirak() (satır 2908)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function blastBirak(p, r)
{
    var b = r.blast;

    if (!b) return;

    r.blast = null;

    var w = p.getWorld();
    var guc = sinirla((r.t - b.t0) / CFG.blastSarj, 0, 1);
    var bas = elKonum(p, 1);

    r.mermiler.push({ q: bas, d: nisanYon(p, r, w, bas), hiz: CFG.blastHiz, omur: 80, guc: guc });
    bekle(r, yetBul("blast"));

    donguDur(p, r, "blast_sarj", 0);
    efekt(w, "blast_atis", bas, 0.7 + guc * 0.3, 1.15 - guc * 0.3);
    par(w, "fireworksSpark", bas.x, bas.y, bas.z, 8, 0.1, 0.1, 0.1, 0.1);

    try { p.swingArm(0); } catch (err) {}
}
```
