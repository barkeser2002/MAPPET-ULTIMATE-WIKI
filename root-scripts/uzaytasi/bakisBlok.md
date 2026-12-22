# uzaytasi.js — bakisBlok() (satır 559)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   YETENEKLER
// =====================================================================
function bakisBlok(p, menzil)
{
    var w = p.getWorld();
    var look = p.getLook();
    var pos = p.getPosition();
    var eh = Number(p.getEyeHeight());
    var sx = pos.x, sy = pos.y + eh, sz = pos.z;
    var ex = sx + look.x * menzil, ey = sy + look.y * menzil, ez = sz + look.z * menzil;
    var sonuc = { vurdu: false, x: ex, y: ey, z: ez, look: look, sx: sx, sy: sy, sz: sz, eh: eh };

    try
    {
        var r = w.rayTraceBlock(sx, sy, sz, ex, ey, ez);

        if (r.isBlock())
        {
            var h = r.getHitPosition();

            sonuc.vurdu = true;
            sonuc.x = h.x; sonuc.y = h.y; sonuc.z = h.z;
        }
    }
    catch (err) {}

    return sonuc;
}
```
