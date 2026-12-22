# sonsuzlukeldiveni.js — mobSec() (satır 781)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- mob se\u00e7imi
function mobSec(ps, seq)
{
    var seen = {}, out = [];

    for (var i = 0; i < ps.length; i++)
    {
        var pos = ps[i].getPosition();
        var ents = [];

        try { ents = liste(ps[i].getWorld().getEntities(pos.x, pos.y, pos.z, AYAR.mobMenzil)); } catch (err) { }

        for (var j = 0; j < ents.length; j++)
        {
            var e = ents[j];

            try
            {
                if (e.isPlayer() || !e.isLivingBase()) continue;
                if (!seq.npc && e.isNpc()) continue;
            }
            catch (e2) { continue; }

            var u = String(e.getUniqueId());

            if (seen[u]) continue;

            seen[u] = 1;
            out.push(u);
        }
    }

    karistir(out);

    var n = Math.floor(Math.min(out.length, AYAR.maxMob * 2) / 2);

    for (var k = 0; k < n && seq.mobs.length < AYAR.maxMob; k++) seq.mobs.push({ u: out[k], at: rnd(0, 6 * seq.f), st: 0 });
}
```
