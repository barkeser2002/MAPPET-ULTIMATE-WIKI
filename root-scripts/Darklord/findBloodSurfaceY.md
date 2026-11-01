# Darklord.js — findBloodSurfaceY() (satır 1432)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function findBloodSurfaceY(world, x, z, refY)
{
    for (var y = refY + 3; y >= refY - 5; y--)
    {
        if (y < 0 || y > 255) continue;

        var block = null;
        try { block = world.getBlock(x, y, z); } catch (e1) {}
        if (!block || isAirBlock(block)) continue;

        return y;
    }

    return -1;
}
```
