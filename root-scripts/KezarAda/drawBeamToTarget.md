# KezarAda.js — drawBeamToTarget() (satır 545)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawBeamToTarget(c, x1, y1, z1, x2, y2, z2, progress)
{
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;

    var steps = Math.floor(22 * progress);
    for (var i = 0; i <= steps; i++)
    {
        var t = i / 22.0;
        var x = x1 + (x2 - x1) * t;
        var y = y1 + (y2 - y1) * t;
        var z = z1 + (z2 - z1) * t;
        particle(c, i % 2 === 0 ? "reddust" : "smoke", x, y, z, 0.02, 0.02, 0.02, 0.01, 1);
    }
}
```
