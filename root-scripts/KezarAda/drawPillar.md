# KezarAda.js — drawPillar() (satır 530)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawPillar(c, x, y, z, height, tick)
{
    var steps = Math.max(3, Math.floor(height * 3));
    for (var i = 0; i <= steps; i++)
    {
        var py = y + 0.05 + (height * i / steps);
        particle(c, i % 2 === 0 ? "smoke" : "reddust", x, py, z, 0.05, 0.03, 0.05, 0.01, 2);
    }

    if (tick % 4 === 0)
    {
        particle(c, "portal", x, y + height, z, 0.12, 0.12, 0.12, 0.01, 3);
    }
}
```
