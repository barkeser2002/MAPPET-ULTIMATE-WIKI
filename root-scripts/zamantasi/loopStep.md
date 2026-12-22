# zamantasi.js — loopStep() (satır 1237)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function loopStep(c)
{
    for (var i = loops.length - 1; i >= 0; i--)
    {
        var job = loops[i];
        var e = job.player ? PL[job.name] : job.e;

        if (e === undefined || e === null || (!job.player && e.getHp() <= 0)) { loops.splice(i, 1); continue; }

        var left = job.next - gt;

        if (left > 0)
        {
            if (gt % 20 === 0)
            {
                bar(e, "DÖNGÜ " + (job.count + 1) + "/" + job.max + "  -  başa dönüşe " + Math.ceil(left / 20) + " sn");
                psSelf(e, "block.note.hat", 0.6, 0.5 + (1 - left / job.period));
            }

            continue;
        }

        // başa sar
        var cur = e.getPosition();

        clockFx(e, cur.x, cur.y, cur.z, 1.5, 0, true);

        if (e.getDimension() === job.dim) e.setPosition(job.x, job.y, job.z);

        e.setHp(clamp(job.hp0, 1, e.getMaxHp()));
        e.setFallDistance(0);
        e.setMotion(0, 0, 0);

        job.count++;
        job.next = gt + job.period;

        burst(e, job.x, job.y + 0.5, job.z, 1.0, 14);
        ps(e, "block.portal.trigger", job.x, job.y, job.z, 0.7, 1.6);

        if (job.player) title(e, "DÖNGÜ #" + job.count, "Her şey başa döndü...", "green");

        if (job.count >= job.max)
        {
            endLoop(job);
            loops.splice(i, 1);
        }
    }
}
```
