# amasyalilokasyon.js — tarama() (satır 239)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tarama-2.md)

```javascript
// Tile entity (sandik, varil, huni, firin...) taramasi - her tick BUDGET kadar blok
function tarama(c)
{
    var p = c.getSubject();
    var name = "";

    try
    {
        name = p.getName();

        var raw = mappet.get(jobKey(name));

        if (raw == null)
        {
            mappet.set(runKey(name), false);
            return;
        }

        var job = JSON.parse(String(raw));
        var world = p.getWorld();
        var left = BUDGET;

        while (left > 0 && job.cy <= job.y2)
        {
            if (world.hasTileEntity(job.cx, job.cy, job.cz))
            {
                var te = world.getTileEntity(job.cx, job.cy, job.cz);

                if (te != null)
                {
                    job.tiles.push({
                        x: job.cx - job.x1,
                        y: job.cy - job.y1,
                        z: job.cz - job.z1,
                        d: String(te.getData().stringify())
                    });
                }
            }

            left--;
            job.cx++;

            if (job.cx > job.x2)
            {
                job.cx = job.x1;
                job.cz++;

                if (job.cz > job.z2)
                {
                    job.cz = job.z1;
                    job.cy++;
                }
            }
        }

        if (job.cy > job.y2)
        {
            // Bitti
            var meta = loadClip(name);

            if (meta != null)
            {
                meta.tiles = job.tiles;
                meta.done = true;
                saveClip(name, meta);
            }
```
