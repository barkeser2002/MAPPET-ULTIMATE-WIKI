# zihintasi.js — gIsin() (satır 512)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 3) I\u015eIN
function gIsin(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var w = p.getWorld();
    var op = p.getPosition();
    var tp = h.getPosition();
    var ox = op.x, oy = op.y + Number(p.getEyeHeight()) - 0.1, oz = op.z;
    var tx = tp.x, ty = tp.y + Number(h.getHeight()) * 0.6, tz = tp.z;
    var dx = tx - ox, dy = ty - oy, dz = tz - oz;
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(4, Math.floor(L / [0, 0.9, 0.55, 0.38][ayar.fx]));
    var i;

    for (i = 0; i <= n; i++)
    {
        var f = i / n;
        var x = ox + dx * f, y = oy + dy * f, z = oz + dz * f;

        toz(w, x, y, z, ACIK);
        toz(w, x + rnd(-0.08, 0.08), y + rnd(-0.08, 0.08), z + rnd(-0.08, 0.08), ALTIN);

        if (ayar.fx >= 2 && i % 3 === 0) toz(w, x + rnd(-0.2, 0.2), y + rnd(-0.2, 0.2), z + rnd(-0.2, 0.2), MAVI);
        if (ayar.fx >= 3 && i % 4 === 0) par(w, "endRod", x, y, z, 1, 0, 0, 0, 0.0);
    }

    par(w, "flame", tx, ty, tz, 22, 0.4, 0.4, 0.4, 0.08);
    par(w, "explode", tx, ty, tz, 1, 0, 0, 0, 0.0);
    ses(w, "minecraft:entity.guardian.attack", ox, oy, oz, 1.0, 1.7);
    ses(w, "minecraft:entity.generic.explode", tx, ty, tz, 0.7, 1.5);

    var hasar = AYAR.isinHasar[ayar.isin];

    try { h.damageAs(p, hasar); } catch (e1) { try { h.damage(hasar); } catch (e2) { } }

    efektVer(h, "nausea", 120, 0);
    efektVer(h, "blindness", 40, 0);
    efektVer(h, "slowness", 60, 1);

    try { h.addMotion(dx / L * 0.8, 0.35, dz / L * 0.8); } catch (e3) { }

    istat(st, "zt_st_hasar", hasar);

    return true;
}
```
