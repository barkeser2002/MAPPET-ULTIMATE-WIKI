# skull.js — drawBeam() (satır 236)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawBeam(world, T, mx, my, mz, ax, ay, az, step, thick)
{
    var dx = ax - mx, dy = ay - my, dz = az - mz;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (len < 0.5) return;

    var n = Math.min(70, Math.floor(len / step));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n;
        var x = mx + dx * t, y = my + dy * t, z = mz + dz * t;

        if (i % 3 === 0) part(world, T.dust, x, y, z, 1.0, 0.5, 0.4);
        else part(world, T.dust, x, y, z, 1.0, 0.06, 0.04);

        if (thick && i % 2 === 0)
        {
            part(world, T.dust, x + 0.14, y, z, 1.0, 0.1, 0.05);
            part(world, T.dust, x - 0.14, y, z, 1.0, 0.1, 0.05);
            part(world, T.dust, x, y + 0.14, z, 1.0, 0.1, 0.05);
            part(world, T.dust, x, y - 0.14, z, 1.0, 0.1, 0.05);
        }
    }
}
```
