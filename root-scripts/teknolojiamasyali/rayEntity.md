# teknolojiamasyali.js — rayEntity() (satır 933)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  SİBER SAVAŞ
// ---------------------------------------------------------------------
function rayEntity(c, s, st)
{
    var eye = eyePos(s);
    var look = unit(s.getLook());

    if (look === null) return null;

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

        if (proj < 0.5 || proj > RANGE) continue;

        var ax = vx - look.x * proj, ay = vy - look.y * proj, az = vz - look.z * proj;

        if (Math.sqrt(ax * ax + ay * ay + az * az) < 1.1 && proj < bestD) { bestD = proj; best = e; }
    }

    return best;
}
```
