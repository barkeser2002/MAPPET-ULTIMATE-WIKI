# VoidMultitoolPolat.js — konulanYereIsinla() (satır 575)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function konulanYereIsinla(c, yerlestiren)
{
    var world = c.getWorld();
    var aday = null;

    try
    {
        var vx = c.getValue("x");
        var vy = c.getValue("y");
        var vz = c.getValue("z");

        if (vx !== null && vx !== undefined && vy !== null && vy !== undefined && vz !== null && vz !== undefined)
        {
            var ax = Math.floor(vx), ay = Math.floor(vy), az = Math.floor(vz);

            if (!isNaN(ax) && !isNaN(ay) && !isNaN(az) && blokVarMi(world, ax, ay, az))
            {
                aday = { x: ax, y: ay, z: az };
            }
        }
    }
    catch (err)
    {
        hataYaz("konulanYereIsinla (x/y/z)", err);
    }

    if (!aday && yerlestiren)
    {
        try
        {
            var ray = yerlestiren.rayTraceBlock(10);

            if (ray && ray.isBlock())
            {
                var rb = ray.getBlock();
                var rx = Math.floor(rb.x), ry = Math.floor(rb.y), rz = Math.floor(rb.z);

                if (blokVarMi(world, rx, ry, rz))
                {
                    aday = { x: rx, y: ry, z: rz };
                }
            }
        }
        catch (err)
        {
            hataYaz("konulanYereIsinla (rayTrace)", err);
        }
    }

    if (!aday)
    {
        return;
    }

    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var o = liste.get(i);
        var st = o.getStates();

        if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_KIRIK) !== 1)
        {
            continue;
        }

        yeniKonumaIsinla(c, o, aday.x, aday.y, aday.z);
    }
}
```
