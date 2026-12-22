# guctasi.js — toggleOverdrive() (satır 626)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggleOverdrive(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var P = pGet(uid);

    if (P.ov)
    {
        P.ov = 0;
        pSet(uid, P);
        ovRemove(pl);

        return res(true, "A\u015f\u0131r\u0131 Y\u00fckleme kapand\u0131.");
    }

    if (enLeft(st, cf, uid) < 12) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi!");

    P.ov = 1;
    pSet(uid, P);
    ovApply(pl, set.ovL);

    var w = pl.getWorld(), p = pl.getPosition();

    w.spawnParticles(ptype(PURPLE), true, p.x, p.y + 1, p.z, 60, 0.6, 0.9, 0.6, 0.15);
    snd(w, "minecraft:entity.wither.spawn", p.x, p.y, p.z, 0.5, 1.8);
    snd(w, "minecraft:block.beacon.activate", p.x, p.y, p.z, 1.0, 0.7);
    ensureTick(c);

    return res(true, "A\u015f\u0131r\u0131 Y\u00fckleme A\u00c7IK: G\u00fc\u00e7 Ta\u015f\u0131 bedenini dolduruyor.");
}
```
