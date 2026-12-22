# zamantasi.js — rewindStep() (satır 986)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](rewindStep-2.md)

```javascript
function rewindStep(c)
{
    for (var i = rewinds.length - 1; i >= 0; i--)
    {
        var job = rewinds[i];
        var ex = PL[job.owner];
        var running = 0;

        job.t++;

        for (var k = 0; k < job.entries.length; k++)
        {
            var en = job.entries[k];
            var e = en.player ? PL[en.name] : en.e;

            if (e === undefined || e === null) { en.idx = en.path.length; continue; }

            if (en.idx < en.path.length)
            {
                var pt = en.path[en.idx];

                e.setPosition(pt.x, pt.y, pt.z);
                e.setMotion(0, 0, 0);

                if (en.player) e.setRotations(pt.pitch, pt.yaw, pt.yaw);

                if (ex !== undefined && en.idx % 2 === 0) pc(ex, pt.x, pt.y + 1.0, pt.z, en.idx % 4 === 0 ? C_GREEN : C_GOLD);

                en.idx++;
                running++;
            }
            else if (!en.finished)
            {
                en.finished = true;

                var mx = e.getMaxHp();

                e.setHp(clamp(en.hpEnd, 1, mx));
                e.setFallDistance(0);
                e.executeCommand("effect @s resistance 3 4 true");

                if (!en.player && en.ai) e.setAIEnabled(true);

                var ep = e.getPosition();

                burst(e, ep.x, ep.y + 0.5, ep.z, 0.8, 12);

                if (en.player) title(e, "ZAMAN GERİ SARILDI", "Her şey eski haline döndü.", "green");
            }
        }

        if (ex !== undefined && job.t % 4 === 0)
        {
            var sp = ex.getPosition();
```
