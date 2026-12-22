# deneme1.js — bul() (satır 21)

[← deneme1.js](index.md) · [← Master](../../wiki.md)

```javascript
function bul(c, o)
{
    var p = o.getPosition();
    var r = o.getRotations();
    var yaw = r.z * Math.PI / 180;
    var pit = r.x * Math.PI / 180;
    var dx = -Math.sin(yaw) * Math.cos(pit);
    var dy = -Math.sin(pit);
    var dz = Math.cos(yaw) * Math.cos(pit);
    var l = c.getWorld().getEntities(p.x, p.y, p.z, MENZIL + 1);
    var best = null;
    var bestA = ESIK;

    for (var i = 0; i < l.length; i++)
    {
        var e = l[i];
        if (!e || e.isSame(o) || !e.isPlayer()) continue;

        var q = e.getPosition();
        var x = q.x - p.x;
        var y = q.y + 1.0 - (p.y + 1.62);
        var z = q.z - p.z;
        var d = Math.sqrt(x * x + y * y + z * z);
        if (d > MENZIL || d < 0.01) continue;

        var dot = (dx * x + dy * y + dz * z) / d;
        var a = Math.acos(Math.max(-1, Math.min(1, dot))) * 180 / Math.PI;
        if (a < bestA)
        {
            bestA = a;
            best = e;
        }
    }
    return best;
}
```
