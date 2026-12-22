# zamantasi.js — releaseDomeProjectiles() (satır 719)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseDomeProjectiles(job)
{
    for (var key in job.projs)
    {
        var pr = job.projs[key];

        pr.e.setMotion(pr.vx, pr.vy, pr.vz);
    }

    job.projs = {};
}
```
