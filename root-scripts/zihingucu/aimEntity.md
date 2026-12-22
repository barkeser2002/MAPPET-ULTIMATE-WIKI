# zihingucu.js — aimEntity() (satır 1010)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- okuma baslat
function aimEntity(c, p)
{
    try
    {
        var ray = p.rayTrace(AIM_RANGE);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isLivingBase() && !e.isSame(p)) return e;
        }
    }
    catch (err) {}

    var pos = p.getPosition(), eyeY = pos.y + p.getEyeHeight(), look = p.getLook(), world = p.getWorld();
    var r = Math.min(AIM_RANGE, 45);
    var list = world.getEntities(pos.x - r, eyeY - r, pos.z - r, pos.x + r, eyeY + r, pos.z + r);
    var best = null, bc = AIM_COS;

    for (var i = 0; i < list.length; i++)
    {
        var t = list[i];

        if (!t || t.isSame(p) || !t.isLivingBase()) continue;

        var tp = t.getPosition();
        var vx = tp.x - pos.x, vy = tp.y + 0.9 - eyeY, vz = tp.z - pos.z;
        var d = Math.sqrt(vx * vx + vy * vy + vz * vz);

        if (d < 1 || d > AIM_RANGE) continue;

        var cs = (vx * look.x + vy * look.y + vz * look.z) / d;

        if (cs > bc) { bc = cs; best = t; }
    }

    return best;
}
```
