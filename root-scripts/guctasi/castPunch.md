# guctasi.js — castPunch() (satır 381)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](castPunch-2.md)

```javascript
// ---------------------------------------------------------------- guc 1: guc yumrugu
function castPunch(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var left = cdLeft(uid, "pn");

    if (left > 0) return res(false, "Yumruk haz\u0131rlan\u0131yor: " + left + " sn.");
    if (!spend(st, cf, uid, cf.cost.pn)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.pn + " gerekli, " + enLeft(st, cf, uid) + " var)");

    var a = aimAt(pl, cf);
    var w = pl.getWorld();
    var spd = 1.0 + 0.6 * set.pnF;
    var hits = 0;
    var cx = a.ex + a.lx * Math.min(a.dist, 4), cy = a.ey + a.ly * Math.min(a.dist, 4), cz = a.ez + a.lz * Math.min(a.dist, 4);
    var list = w.getEntities(a.ex, a.ey, a.ez, 7);

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!livingOk(e, cf, uid)) continue;

        var ep = e.getPosition();
        var dx = ep.x - a.ex, dy = ep.y + 1 - a.ey, dz = ep.z - a.ez;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        var dot = (dx * a.lx + dy * a.ly + dz * a.lz) / d;
        var primary = a.kind === "entity" && a.e && String(e.getUniqueId()) === String(a.e.getUniqueId()) && a.dist <= 8;

        if (!primary && dot < 0.5) continue;

        hurt(pl, e, primary ? CFG.yumrukHasar : CFG.yumrukHasar * 0.3, cf);
        launch(e, a.lx * spd * (primary ? 1 : 0.6), 0.45 + 0.12 * set.pnF, a.lz * spd * (primary ? 1 : 0.6));
        w.spawnParticles(ptype(PURPLE), true, ep.x, ep.y + 1, ep.z, 25, 0.3, 0.4, 0.3, 0.05);
        hits++;
    }
```
