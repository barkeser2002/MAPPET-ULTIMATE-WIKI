# guctasi.js — aimAt() (satır 221)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- hedefleme / geometri
function aimAt(pl, cf)
{
    var eye = pl.getPosition();
    var ey = eye.y + pl.getEyeHeight();
    var look = pl.getLook();
    var rt = pl.rayTrace(cf.menzil);
    var out = {kind: "miss", e: null, ex: eye.x, ey: ey, ez: eye.z, lx: look.x, ly: look.y, lz: look.z,
               x: eye.x + look.x * cf.menzil, y: ey + look.y * cf.menzil, z: eye.z + look.z * cf.menzil, dist: cf.menzil};

    if (rt.isEntity() && rt.getEntity())
    {
        var ep = rt.getEntity().getPosition();

        out.kind = "entity";
        out.e = rt.getEntity();
        out.x = ep.x;
        out.y = ep.y + 1;
        out.z = ep.z;
        out.dist = Math.sqrt((out.x - eye.x) * (out.x - eye.x) + (out.y - ey) * (out.y - ey) + (out.z - eye.z) * (out.z - eye.z));
    }
    else if (rt.isBlock())
    {
        var h = rt.getHitPosition();

        out.kind = "block";
        out.x = h.x;
        out.y = h.y;
        out.z = h.z;
        out.dist = Math.sqrt((h.x - eye.x) * (h.x - eye.x) + (h.y - ey) * (h.y - ey) + (h.z - eye.z) * (h.z - eye.z));
    }

    return out;
}
```
