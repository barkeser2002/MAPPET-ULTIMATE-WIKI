# guctasi.js — toggleBeam() (satır 441)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- guc 2: guc isini
function toggleBeam(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var P = pGet(uid);

    if (P.bm > 0)
    {
        P.bm = 0;
        pSet(uid, P);

        return res(true, "G\u00fc\u00e7 I\u015f\u0131n\u0131 kesildi.");
    }

    if (!spend(st, cf, uid, cf.cost.bm)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.bm + " gerekli, " + enLeft(st, cf, uid) + " var)");

    P.bm = set.bmS * 20;
    P.t = 0;
    pSet(uid, P);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.lightning.thunder", p.x, p.y, p.z, 0.6, 1.8);
    snd(w, "minecraft:block.portal.trigger", p.x, p.y, p.z, 0.8, 1.9);
    ensureTick(c);

    return res(true, "G\u00fc\u00e7 I\u015f\u0131n\u0131 a\u00e7\u0131ld\u0131 (" + set.bmS + " sn). Bakt\u0131\u011f\u0131n yeri izler.");
}
```
