# simbiyort.js — tendrils() (satır 615)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function tendrils(host, n, hot)
{
    var count = 1 + QUALITY + (hot ? 2 : 0);
    var segs = 3 + QUALITY;

    for (var i = 0; i < count; i++)
    {
        var base = i * 6.2832 / count + n * 0.03;

        for (var k = 1; k <= segs; k++)
        {
            var s = k / segs;
            var ang = base + Math.sin(n * 0.11 + i) * 0.9 * s;
            var rr = 0.35 + s * (1.0 + 0.25 * Math.sin(n * 0.17 + i * 2));
            var yy = 1.25 + s * 0.9 * Math.sin(n * 0.13 + i) + s * 0.35;

            cfx(host, Math.cos(ang) * rr, yy, Math.sin(ang) * rr, k === segs ? (hot ? C_HOT : C_BASE) : C_DARK);
        }
    }
}
```
