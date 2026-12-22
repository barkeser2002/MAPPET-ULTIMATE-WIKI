# zamantasi.js — endFreeze() (satır 645)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function endFreeze(job, ex)
{
    for (var i = 0; i < job.entries.length; i++) unfreezeEntry(job.entries[i]);

    if (ex)
    {
        ps(ex, "block.portal.trigger", job.center.x, job.center.y, job.center.z, 0.6, 0.6);
        burst(ex, job.center.x, job.center.y + 0.5, job.center.z, 1.0, 18);
    }
}
```
