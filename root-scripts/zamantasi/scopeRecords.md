# zamantasi.js — scopeRecords() (satır 874)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GERİ SARMA
// ---------------------------------------------------------------------
function scopeRecords(c, s, st)
{
    var recs = [];
    var p = s.getPosition();

    if (st.scope === 0)
    {
        var mine = hist[String(s.getUniqueId())];

        if (mine) recs.push(mine);
    }
    else if (st.scope === 1)
    {
        var t = getTarget(c, s, st);

        if (t !== null)
        {
            var r = hist[String(t.getUniqueId())];

            if (r) recs.push(r);
        }
    }
    else
    {
        var R = Math.min(st.rad, radiusCap(st));

        for (var k in hist)
        {
            var rec = hist[k];

            if (gt - rec.seen > REC_EVERY * 3) continue;

            var last = rec.samples[rec.samples.length - 1];

            if (!last || last.dim !== s.getDimension()) continue;
            if (rec.player && !st.opts.players && rec.name !== s.getName()) continue;
            if (!rec.player && !st.opts.mobs) continue;

            var dx = last.x - p.x, dy = last.y - p.y, dz = last.z - p.z;

            if (dx * dx + dy * dy + dz * dz <= R * R) recs.push(rec);
        }
    }

    return recs;
}
```
