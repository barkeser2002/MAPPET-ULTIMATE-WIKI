# spawn.js — patlat() (satır 743)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// patlama: alan hasari + savrulma + yang\u0131n; g\u00f6rsel kaydi
function patlat(p, w, rec, ayar, st, yeni)
{
    var R = rec.R;
    var ents = liste(w.getEntities(rec.x, rec.y, rec.z, R));

    for (var i = 0; i < ents.length; i++)
    {
        var h = ents[i];

        if (!gecerli(p, h)) continue;

        var hp = h.getPosition();
        var dx = hp.x - rec.x, dy = (hp.y + 1) - rec.y, dz = hp.z - rec.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var f = 1 - clamp(d / (R + 0.5), 0, 1) * 0.6;
        var v = hasarVer(p, h, rec.dmg * f, ayar, st);

        istat(st, "hs_st_hasar", v);
        yak(h, 4, ayar);
        efektVer(h, "slowness", 50, 1);

        var L = Math.sqrt(dx * dx + dz * dz) || 1;

        try { h.addMotion(dx / L * 1.1 * f, 0.5, dz / L * 1.1 * f); } catch (e2) { }

        par(w, "crit", hp.x, hp.y + 1, hp.z, 12, 0.4, 0.5, 0.4, 0.5);
    }

    ses(w, "minecraft:entity.generic.explode", rec.x, rec.y, rec.z, 1.0, 0.6);
    ses(w, "minecraft:entity.wither.break_block", rec.x, rec.y, rec.z, 0.8, 0.7);
    par(w, "explode", rec.x, rec.y, rec.z, 3, R * 0.3, R * 0.3, R * 0.3, 0.0);

    yeni.push({ t: "bx", x: rec.x, y: rec.y, z: rec.z, tt0: Number(w.getTotalTime()), R: R });
}
```
