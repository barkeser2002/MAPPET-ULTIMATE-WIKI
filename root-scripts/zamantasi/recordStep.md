# zamantasi.js — recordStep() (satır 507)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GEÇMİŞ KAYDI
// ---------------------------------------------------------------------
function recordStep(c)
{
    if (gt % REC_EVERY !== 0) return;

    for (var owner in S)
    {
        var st = S[owner];
        var me = PL[owner];

        if (!st.opts.record || me === undefined) continue;

        var p = me.getPosition();
        var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z)
            + ",r=" + REC_RANGE + "]"));

        for (var i = 0; i < list.length; i++)
        {
            var e = list[i];

            if (e.getMaxHp() <= 0) continue;

            var key = String(e.getUniqueId());
            var rec = hist[key];

            if (!rec) rec = hist[key] = { e: e, name: e.getName(), player: e.isPlayer(), samples: [], seen: gt };

            rec.e = e;
            rec.seen = gt;

            var pos = e.getPosition();

            rec.samples.push({ x: pos.x, y: pos.y, z: pos.z, hp: e.getHp(), yaw: e.getYaw(), pitch: e.getPitch(), dim: e.getDimension(), t: gt });

            while (rec.samples.length > MAX_SAMPLES) rec.samples.shift();
        }
    }

    for (var k in hist) if (gt - hist[k].seen > 400) delete hist[k];
}
```
