# soldierboy.js — serpinti() (satır 1102)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  RADYOAKTIF SERPINTI
// ---------------------------------------------------------------------
function serpinti(c, p, w, rec, tt, ayar, st, t)
{
    if (t > AYAR.fallout) return;

    var R = rec.R * 0.55;
    var n = [0, 3, 5, 8][rec.fx];
    var i;

    for (i = 0; i < n; i++)
    {
        var a = rnd(0, Math.PI * 2), r = Math.sqrt(Math.random()) * R;

        toz(w, rec.x + Math.cos(a) * r, rec.gy + rnd(0.1, 1.6), rec.z + Math.sin(a) * r, i % 3 === 0 ? SARI : YESIL);
    }

    if (tt % 6 === 0)
    {
        var ga = rnd(0, Math.PI * 2), gr = Math.sqrt(Math.random()) * R;

        ses(w, "minecraft:block.note.hat", rec.x + Math.cos(ga) * gr, rec.gy, rec.z + Math.sin(ga) * gr, 0.6, 1.8 + Math.random() * 0.5);
    }

    // saniyede bir: serpintidekilere hafif zehirlenme
    if (rec.radz && tt % 20 === 0)
    {
        var ents = liste(w.getEntities(rec.x, rec.gy + 1, rec.z, R));

        for (var e = 0; e < ents.length; e++)
        {
            var h = ents[e];

            if (h === null || h === undefined || h.isSame(p)) continue;

            try { if (!h.isLivingBase()) continue; } catch (e1) { continue; }

            if (h.isPlayer() && AYAR.korumali.indexOf(lc(h.getName())) >= 0) continue;

            efektVer(h, "nausea", 100, 0);
            efektVer(h, "hunger", 100, 0);
            efektVer(h, "weakness", 100, 0);
        }
    }
}
```
