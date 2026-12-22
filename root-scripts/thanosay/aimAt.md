# thanosay.js — aimAt() (satır 209)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- hedefleme
function aimAt(pl, cf)
{
    var eye = pl.getPosition();
    var ey = eye.y + pl.getEyeHeight();
    var look = pl.getLook();
    var rt = pl.rayTrace(cf.menzil);
    var out = {e: null, x: eye.x + look.x * cf.menzil, y: ey + look.y * cf.menzil, z: eye.z + look.z * cf.menzil, kind: "miss"};

    if (rt.isEntity() && rt.getEntity())
    {
        var e = rt.getEntity();
        var ep = e.getPosition();

        out.e = e;
        out.x = ep.x;
        out.y = ep.y + 1.0;
        out.z = ep.z;
        out.kind = "entity";
    }
    else if (rt.isBlock())
    {
        var h = rt.getHitPosition();

        out.x = h.x;
        out.y = h.y;
        out.z = h.z;
        out.kind = "block";
    }

    return out;
}
```
