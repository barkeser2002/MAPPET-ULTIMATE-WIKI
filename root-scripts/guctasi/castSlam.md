# guctasi.js — castSlam() (satır 553)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](castSlam-2.md)

```javascript
// ---------------------------------------------------------------- guc 3: yer parcalama
function castSlam(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var left = cdLeft(uid, "sl");

    if (left > 0) return res(false, "Yer Par\u00e7alama dinleniyor: " + left + " sn.");
    if (!spend(st, cf, uid, cf.cost.sl)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.sl + " gerekli, " + enLeft(st, cf, uid) + " var)");

    var w = pl.getWorld(), p = pl.getPosition();
    var R = set.slR;
    var list = w.getEntities(p.x, p.y, p.z, R);
    var hits = 0;

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!livingOk(e, cf, uid)) continue;

        var ep = e.getPosition();
        var dx = ep.x - p.x, dz = ep.z - p.z;
        var hd = Math.sqrt(dx * dx + dz * dz) || 1;
        var d = Math.sqrt(dx * dx + (ep.y - p.y) * (ep.y - p.y) + dz * dz);
        var f = clamp(1 - d / R, 0, 1);

        hurt(pl, e, CFG.yerHasar * (0.35 + 0.65 * f), cf);
        launch(e, dx / hd * (0.4 + 1.0 * f), 0.8 + 1.0 * f, dz / hd * (0.4 + 1.0 * f));
        hits++;
    }
```
