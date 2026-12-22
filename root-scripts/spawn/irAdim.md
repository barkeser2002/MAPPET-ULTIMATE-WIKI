# spawn.js — irAdim() (satır 892)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](irAdim-2.md)

```javascript
// ---------------------------------------------------------------------
//  OLUMCUL ISIN (kanalize)
// ---------------------------------------------------------------------
function irAdim(p, w, rec, tt, ayar, st)
{
    var age = tt - rec.tt0;

    if (age > rec.dur)
    {
        efektAl(p, "slowness");

        return false;
    }

    var pos = p.getPosition();
    var look = birim([Number(p.getLook().x), Number(p.getLook().y), Number(p.getLook().z)]);
    var eh = Number(p.getEyeHeight());
    var ox = pos.x + look[0] * 0.5, oy = pos.y + eh - 0.15, oz = pos.z + look[2] * 0.5;
    var L = ayar.rng;
    var r;
    var vur = null;
    var i;

    try { r = p.rayTrace(L); } catch (err) { r = null; }

    var bx = ox + look[0] * L, by = oy + look[1] * L, bz = oz + look[2] * L;

    if (r !== null)
    {
        if (r.isEntity() && r.getEntity() !== null && r.getEntity() !== undefined)
        {
            var ep = r.getEntity().getPosition();

            bx = ep.x; by = ep.y + 1; bz = ep.z;
        }
        else if (r.isBlock())
        {
            var hp = r.getHitPosition();

            bx = hp.x; by = hp.y; bz = hp.z;
        }
    }

    var dx = bx - ox, dy = by - oy, dz = bz - oz;
    var D = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    var u = birim([dx, dy, dz]);

    // \u0131\u015f\u0131n eksenine dik iki taban
    var t1 = birim([-u[2], 0, u[0]]);
    var t2 = birim([u[1] * t1[2] - u[2] * t1[1], u[2] * t1[0] - u[0] * t1[2], u[0] * t1[1] - u[1] * t1[0]]);
    var adim = [0, 0.6, 0.42, 0.3][ayar.fx];
    var n = Math.max(3, Math.round(D / adim));
    var genislik = 0.18 + Math.min(1, age / 6) * 0.1 + Math.sin(tt * 0.5) * 0.03;
```
