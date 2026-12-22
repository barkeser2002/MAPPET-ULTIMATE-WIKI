# guctasi.js — castNova() (satır 696)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function castNova(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var st = S(c), cf = cfgGet(st), uid = String(pl.getUniqueId());
    var set = setsGet(st, uid);
    var P = pGet(uid);
    var left = cdLeft(uid, "nv");

    if (P.nv) return res(false, "Nova zaten \u015farj oluyor.");
    if (left > 0) return res(false, "Nova dinleniyor: " + left + " sn.");
    if (!spend(st, cf, uid, cf.cost.nv)) return res(false, "Yetersiz g\u00fc\u00e7 enerjisi! (" + cf.cost.nv + " gerekli, " + enLeft(st, cf, uid) + " var)");

    P.nv = {t: 0, R: set.nvR};
    pSet(uid, P);
    pl.applyPotion(mappet.getPotion("slowness"), NOVA_CHARGE + 10, 4, false);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.wither.spawn", p.x, p.y, p.z, 1.0, 0.5);
    snd(w, "minecraft:block.portal.trigger", p.x, p.y, p.z, 1.0, 0.5);
    cdSet(uid, "nv", 20);
    ensureTick(c);

    return res(true, "Nova \u015farj oluyor... \u00c7evreden g\u00fc\u00e7 \u00e7ekiliyor!");
}
```
