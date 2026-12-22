# zihintasi.js — tasiAdim() (satır 963)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function tasiAdim(p, h, w, rec, ayar, tt)
{
    var op = p.getPosition();
    var look = p.getLook();
    var tp = h.getPosition();
    var hh = Number(h.getHeight());
    var gx = op.x + look.x * AYAR.tasiMesafe;
    var gy = op.y + Number(p.getEyeHeight()) + look.y * AYAR.tasiMesafe - hh * 0.5;
    var gz = op.z + look.z * AYAR.tasiMesafe;
    var nx = tp.x + (gx - tp.x) * 0.35, ny = tp.y + (gy - tp.y) * 0.35, nz = tp.z + (gz - tp.z) * 0.35;

    try { h.lockPosition(nx, ny, nz); if (!h.isPlayer()) h.setPosition(nx, ny, nz); } catch (err) { }

    // d\u00f6nen sar\u0131 halkalar
    var a = tt * 0.3;

    for (var k = 0; k < 6; k++)
    {
        var an = a + k * Math.PI / 3;

        toz(w, nx + Math.cos(an) * 0.8, ny + hh * 0.5 + Math.sin(a * 0.5 + k) * 0.5, nz + Math.sin(an) * 0.8, k % 2 ? ACIK : ALTIN);
    }

    if (tt % 6 === 0) par(w, "endRod", nx, ny, nz, 3, 0.4, hh * 0.4, 0.4, 0.02);

    if (tt % 4 === 0)
    {
        var ox = op.x, oy = op.y + Number(p.getEyeHeight()), oz = op.z;

        for (var i = 1; i < 8; i++)
        {
            var f = i / 8;

            toz(w, ox + (nx - ox) * f, oy + (ny + hh * 0.5 - oy) * f, oz + (nz - oz) * f, ALTIN);
        }
    }
}
```
