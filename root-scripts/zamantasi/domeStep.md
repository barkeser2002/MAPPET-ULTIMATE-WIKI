# zamantasi.js — domeStep() (satır 731)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](domeStep-2.md)

```javascript
function domeStep(c)
{
    for (var i = domes.length - 1; i >= 0; i--)
    {
        var job = domes[i];
        var ex = PL[job.owner];
        var st = getS(job.owner);

        if (gt >= job.until)
        {
            releaseDomeProjectiles(job);
            domes.splice(i, 1);
            continue;
        }

        job.t++;

        var ctr = job.center;
        var seen = {};

        // havadaki mermiler: gerçek hız saklanır, ekranda yavaş ilerler
        for (var t = 0; t < PROJECTILES.length; t++)
        {
            var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(ctr.x) + ",y=" + Math.floor(ctr.y) + ",z=" + Math.floor(ctr.z)
                + ",r=" + job.R + ",type=" + PROJECTILES[t] + "]"));

            for (var k = 0; k < list.length; k++)
            {
                var pr = list[k];
                var key = String(pr.getUniqueId());
                var rec = job.projs[key];

                if (!rec)
                {
                    var m = pr.getMotion();

                    rec = job.projs[key] = { e: pr, vx: m.x, vy: m.y, vz: m.z };
                }

                rec.vy -= 0.05 * SLOW_FACTOR;
                pr.setMotion(rec.vx * SLOW_FACTOR, rec.vy * SLOW_FACTOR, rec.vz * SLOW_FACTOR);
                seen[key] = true;
            }
        }

        // alandan çıkan mermi tam hızına döner
        for (var key2 in job.projs)
        {
            if (!seen[key2])
            {
                var out = job.projs[key2];

                out.e.setMotion(out.vx, out.vy, out.vz);
                delete job.projs[key2];
            }
        }
```
