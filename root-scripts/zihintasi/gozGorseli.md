# zihintasi.js — gozGorseli() (satır 877)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// g\u00f6z parlamas\u0131 + zihin ba\u011f\u0131 \u00e7izgisi
function gozGorseli(p, h, w, tt, ayar)
{
    var tp = h.getPosition();
    var eh = Number(h.getEyeHeight());
    var rot = h.getRotations();
    var yaw = Number(rot.y) * Math.PI / 180;
    var sx = Math.cos(yaw) * 0.14, sz = Math.sin(yaw) * 0.14;
    var fx = -Math.sin(yaw) * 0.28, fz = Math.cos(yaw) * 0.28;

    toz(w, tp.x + fx + sx, tp.y + eh, tp.z + fz + sz, ALTIN);
    toz(w, tp.x + fx - sx, tp.y + eh, tp.z + fz - sz, ALTIN);

    if (ayar.fx >= 2 && tt % 4 === 0) par(w, "endRod", tp.x, tp.y + eh + 0.5, tp.z, 1, 0.1, 0.1, 0.1, 0.0);

    // ba\u011f \u00e7izgisi
    if (tt % 4 === 0)
    {
        var op = p.getPosition();
        var ox = op.x, oy = op.y + Number(p.getEyeHeight()), oz = op.z;
        var dx = tp.x - ox, dy = tp.y + eh - oy, dz = tp.z - oz;
        var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var n = Math.min(22, Math.floor(L / 0.8));

        for (var i = 1; i < n; i++)
        {
            var f = i / n;

            toz(w, ox + dx * f, oy + dy * f + Math.sin(f * 9 + tt * 0.3) * 0.12, oz + dz * f, i % 2 === 0 ? ALTIN : ACIK);
        }
    }
}
```
