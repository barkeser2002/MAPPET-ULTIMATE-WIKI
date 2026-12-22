# KezarAda.js — ring() (satır 501)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function ring(c, x, y, z, radius, points, type, red)
{
    for (var i = 0; i < points; i++)
    {
        var a = Math.PI * 2.0 * i / points;
        var px = x + Math.cos(a) * radius;
        var pz = z + Math.sin(a) * radius;

        if (red)
        {
            particle(c, "reddust", px, y, pz, 0.18, 0.0, 0.02, 0.05, 1);
        }
        else
        {
            particle(c, type, px, y, pz, 0.02, 0.01, 0.02, 0.01, 1);
        }
    }
}
```
