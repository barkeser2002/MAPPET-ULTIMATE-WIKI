# GravitonCrush.js — kazi() (satır 161)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
// Cukuru kazar ve kaydeder
function kazi(w, cx, gy, cz, kayit)
{
    for (var k = 0; k < DERINLIK + 4; k++)
    {
        var y = gy + 4 - k;
        var kat = Math.max(0, k - 4);
        var r = Math.max(2, CUKUR_R - kat * 1.5);

        for (var bx = -Math.ceil(r); bx <= Math.ceil(r); bx++)
        {
            for (var bz = -Math.ceil(r); bz <= Math.ceil(r); bz++)
            {
                if (bx * bx + bz * bz > r * r) { continue; }

                var wx = Math.floor(cx) + bx, wz = Math.floor(cz) + bz;
                var b = w.getBlock(wx, y, wz);

                if (b === null || b.isAir()) { continue; }

                kayit.push({ x: wx, y: y, z: wz, id: b.getBlockId(), meta: b.getMeta() });
                w.removeBlock(wx, y, wz);
            }
        }
    }
}
```
