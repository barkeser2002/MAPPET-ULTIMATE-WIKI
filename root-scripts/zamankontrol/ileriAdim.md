# zamankontrol.js — ileriAdim() (satır 1240)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// true: iş bitti
function ileriAdim(c, e, uuid, job)
{
    var D = depo();
    var dunya = e.getWorld();

    job[5] += job[4];

    var adim = Math.floor(job[5]);

    if (adim < 1) return false;

    job[5] -= adim;

    for (var s = 0; s < adim; s++)
    {
        if (job[3] >= job[2]) { D.get("ileri").remove(uuid); return true; }

        var pos = e.getPosition();
        var nx = pos.x + job[0];
        var nz = pos.z + job[1];
        var ny = pos.y;

        if (job[6] === 1 && !gecilebilir(dunya, nx, ny, nz))
        {
            if (gecilebilir(dunya, nx, ny + 1, nz)) ny += 1;         // bir blok basamak çık
            else { D.get("ileri").remove(uuid); return true; }       // duvar: dur
        }

        konumaTasi(e, nx, ny, nz, e.getPitch(), e.getYaw(), e.getYawHead());
        job[3] += 1;

        try { dunya.spawnParticles(mappet.getParticleType("cloud"), false, nx, ny + 1, nz, 4, 0.2, 0.3, 0.2, 0.02); } catch (err) {}
    }

    if (job[3] >= job[2]) { D.get("ileri").remove(uuid); return true; }

    return false;
}
```
