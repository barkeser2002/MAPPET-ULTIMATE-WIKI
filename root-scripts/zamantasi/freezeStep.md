# zamantasi.js — freezeStep() (satır 656)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function freezeStep(c)
{
    for (var i = freezes.length - 1; i >= 0; i--)
    {
        var job = freezes[i];
        var ex = PL[job.owner];

        if (gt >= job.until)
        {
            endFreeze(job, ex);
            freezes.splice(i, 1);
            continue;
        }

        job.t++;

        for (var k = 0; k < job.entries.length; k++)
        {
            var en = job.entries[k];

            if (en.kind === "proj")
            {
                en.e.setPosition(en.x, en.y, en.z);
                en.e.setMotion(0, 0, 0);
            }
            else if (job.t % 10 === 0)
            {
                var e = en.player ? PL[en.name] : en.e;

                if (e !== undefined && e !== null) pp(e, "endRod", en.x, en.y + 1.0, en.z, 0.3, 0.3, 0.3, 0.02, 3);
            }
        }

        if (ex !== undefined)
        {
            if (job.t % 4 === 0) clockFx(ex, job.center.x, job.center.y, job.center.z, job.R, job.t, false);
            if (job.t % 20 === 0) ps(ex, "block.note.hat", job.center.x, job.center.y, job.center.z, 0.6, 0.6);
        }
    }
}
```
