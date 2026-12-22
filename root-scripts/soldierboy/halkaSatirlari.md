# soldierboy.js — halkaSatirlari() (satır 1170)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// r0..r1 halkasi icin satir satir (z sirasi) dolgu girdileri uretir
function halkaSatirlari(rec, r0, r1, y1, y2)
{
    var cx = Math.floor(rec.x), cz = Math.floor(rec.z);

    y1 = clamp(y1, 1, 254);
    y2 = clamp(y2, 1, 255);

    if (y2 < y1) return;

    for (var dz = -r1; dz <= r1; dz++)
    {
        var ho = Math.floor(Math.sqrt(Math.max(0, r1 * r1 - dz * dz)));
        var hi = Math.abs(dz) < r0 ? Math.floor(Math.sqrt(Math.max(0, r0 * r0 - dz * dz))) : -1;
        var z = cz + dz;

        if (hi < 0) ekleSegment(rec, cx - ho, cx + ho, y1, y2, z);
        else
        {
            ekleSegment(rec, cx - ho, cx - hi - 1, y1, y2, z);
            ekleSegment(rec, cx + hi + 1, cx + ho, y1, y2, z);
        }
    }
}
```
