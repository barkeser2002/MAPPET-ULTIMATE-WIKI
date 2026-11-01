# Darklord.js — addBloodSpreadLine() (satır 1397)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function addBloodSpreadLine(pool, x1, z1, x2, z2, cx, cz, radiusSq)
{
    var dx = x2 - x1;
    var dz = z2 - z1;
    var steps = Math.max(Math.abs(dx), Math.abs(dz));
    if (steps < 1)
    {
        addBloodSpreadFrontier(pool, x2, z2);
        return;
    }

    for (var i = 1; i <= steps; i++)
    {
        var x = Math.round(x1 + dx * i / steps);
        var z = Math.round(z1 + dz * i / steps);
        var rx = x - cx;
        var rz = z - cz;
        if (rx * rx + rz * rz <= radiusSq) addBloodSpreadFrontier(pool, x, z);
    }
}
```
