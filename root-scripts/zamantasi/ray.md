# zamantasi.js — ray() (satır 271)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ray(c, s, st)
{
    var eye = eyePos(s);
    var look = unit(s.getLook());

    if (look === null) return { e: null, blk: null };

    var w = s.getWorld();
    var bd = RANGE + 1, blk = null;

    for (var d = 0.6; d <= RANGE; d += 0.25)
    {
        var x = eye.x + look.x * d, y = eye.y + look.y * d, z = eye.z + look.z * d;

        if (solid(w, x, y, z))
        {
            bd = d;
            blk = { x: Math.floor(x), y: Math.floor(y), z: Math.floor(z), d: d };
            break;
        }
    }

    var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(eye.x) + ",y=" + Math.floor(eye.y) + ",z=" + Math.floor(eye.z)
        + ",r=" + RANGE + "]"));
    var best = null, bestD = 9999;

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (!allowedEntity(s, st, e)) continue;

        var p = e.getPosition();
        var vx = p.x - eye.x, vy = (p.y + 0.9) - eye.y, vz = p.z - eye.z;
        var proj = vx * look.x + vy * look.y + vz * look.z;

        if (proj < 0.5 || proj > Math.min(bd, RANGE)) continue;

        var ax = vx - look.x * proj, ay = vy - look.y * proj, az = vz - look.z * proj;

        if (Math.sqrt(ax * ax + ay * ay + az * az) < 1.1 && proj < bestD) { bestD = proj; best = e; }
    }

    return { e: (best !== null && bestD <= bd) ? best : null, blk: blk };
}
```
