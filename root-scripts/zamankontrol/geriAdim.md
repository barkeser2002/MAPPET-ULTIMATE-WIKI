# zamankontrol.js — geriAdim() (satır 1053)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// true: iş bitti
function geriAdim(c, e, uuid, job)
{
    var D = depo();
    var arr = D.get("d").get(uuid);
    var mor = D.get("m").get(uuid);
    var meta = D.get("h").get(uuid);

    if (arr === null || arr === undefined || meta === null || meta === undefined) return true;

    var head = meta[0] | 0;

    job[2] += job[3] * 0.5;                // 1x = gerçek zamanlı (kare başına 2 tick)

    var adim = Math.floor(job[2]);

    if (adim < 1) return false;

    job[2] -= adim;

    var hedefYas = job[1] | 0;
    var yeni = Math.min(hedefYas, (job[0] | 0) + adim);
    var slot = slotAl(head, yeni);
    var i = slot * KARE;
    var bitti = false;

    if (arr[i + F_DIM] !== Number(e.getDimension()))
    {
        bitti = true;                       // boyut değişti: burada bırak
    }
    else
    {
        konumaTasi(e, arr[i + F_X], arr[i + F_Y], arr[i + F_Z], arr[i + F_PITCH], arr[i + F_YAW], arr[i + F_YAWHEAD]);

        if (e.isPlayer() || e.isNpc())
        {
            var ms = mor[slot];
            var oncekiMs = mor[slotAl(head, job[6] | 0)];

            if (ms !== null && ms !== undefined && ms !== oncekiMs) morphUygula(e, ms);
        }

        job[6] = yeni;
        job[0] = yeni;

        if (job[5] === 1)
        {
            try
            {
                e.getWorld().spawnParticles(mappet.getParticleType("portal"), false, arr[i + F_X], arr[i + F_Y] + 1, arr[i + F_Z], 5, 0.25, 0.4, 0.25, 0.3);
            }
            catch (err) {}
        }

        if (yeni >= hedefYas) bitti = true;
    }

    if (bitti) geriBitir(c, e, uuid, job);

    return bitti;
}
```
