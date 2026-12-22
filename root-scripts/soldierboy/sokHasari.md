# soldierboy.js — sokHasari() (satır 950)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sokHasari-2.md)

```javascript
function sokHasari(c, p, w, rec, ps, cy, r, ayar, st)
{
    var ents = liste(w.getEntities(rec.x, cy, rec.z, r + 3));
    var sayac = { n: rec.cvn };

    for (var i = 0; i < ents.length; i++)
    {
        var h = ents[i];

        if (h === null || h === undefined || h.isSame(p)) continue;

        try { if (!h.isLivingBase()) continue; } catch (e1) { continue; }

        if (h.isPlayer())
        {
            if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) continue;

            if (!AYAR.yaratici)
            {
                try { var gm = h.getGameMode(); if (gm === 1 || gm === 3) continue; } catch (e2) { }
            }
        }

        var u = String(h.getUniqueId());

        if (rec.hit[u]) continue;

        var hp = h.getPosition();
        var dx = hp.x - rec.x, dy = (hp.y + 1) - cy, dz = hp.z - rec.z;
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist > r + 1) continue;

        rec.hit[u] = 1;

        var f = 1 - clamp(dist / rec.R, 0, 1) * 0.75;
        var hasar = AYAR.hasar[rec.lvl] * rec.q * f;

        // hasar (olumcul kapaliysa 1 HP birakir)
        var cur = 20;

        try { cur = Number(h.getHp()); } catch (e3) { }

        var d = rec.lethal ? hasar : Math.min(hasar, Math.max(0, cur - 1));

        if (d > 0)
        {
            try { h.damageAs(p, d); } catch (e4) { try { h.damage(d); } catch (e5) { } }
        }

        istat(st, "sb_st_hasar", d);

        // sok dalgasi savrulmasi
        var L = Math.sqrt(dx * dx + dz * dz) || 1;
        var kuv = clamp(0.8 + 2.4 * f * (0.5 + rec.q), 0.8, 3.2);

        try { h.addMotion(dx / L * kuv, 0.6 + f * 0.9, dz / L * kuv); } catch (e6) { }
```
