# zihintasi.js — kontrolAdim() (satır 909)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kontrolAdim(c, p, h, w, rec, ayar, tt)
{
    var op = p.getPosition();
    var rot = p.getRotations();
    var tp = h.getPosition();
    var nx = tp.x, nz = tp.z;

    if (rec.m === "kukla")
    {
        // sahibin hareket farki hedefe uygulan\u0131r
        var dx = op.x - rec.px, dz = op.z - rec.pz;

        rec.px = op.x;
        rec.pz = op.z;

        if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001)
        {
            if (gecilebilir(w, tp.x + dx, tp.y, tp.z + dz)) { nx = tp.x + dx; nz = tp.z + dz; }
        }

        try { h.lockRotation(Number(rot.y), Number(rot.x), Number(rot.y)); } catch (err) { }

        try { if (!h.isPlayer()) h.setRotations(Number(rot.x), Number(rot.y), Number(rot.y)); } catch (e2) { }
    }
    else
    {
        // takip: sahibinin arkas\u0131nda durur
        var yaw = Number(rot.y) * Math.PI / 180;
        var ax = op.x + Math.sin(yaw) * AYAR.takipMesafe;
        var az = op.z - Math.cos(yaw) * AYAR.takipMesafe;
        var ddx = ax - tp.x, ddz = az - tp.z;
        var d = Math.sqrt(ddx * ddx + ddz * ddz);

        if (d > 0.25)
        {
            var adim = Math.min(d, 0.42);
            var tx = tp.x + ddx / d * adim, tz = tp.z + ddz / d * adim;

            if (gecilebilir(w, tx, tp.y, tz)) { nx = tx; nz = tz; }
        }

        var lx = op.x - tp.x, lz = op.z - tp.z;
        var by = Math.atan2(-lx, lz) * 180 / Math.PI;

        try { h.lockRotation(by, 5, by); } catch (e3) { }

        try { if (!h.isPlayer()) h.setRotations(5, by, by); } catch (e4) { }
    }

    try { h.lockPosition(nx, tp.y, nz); if (!h.isPlayer()) h.setPosition(nx, tp.y, nz); } catch (e5) { }

    gozGorseli(p, h, w, tt, ayar);
}
```
