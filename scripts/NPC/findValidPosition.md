# NPC.js — findValidPosition() (satır 492)

[← NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function findValidPosition(world, x, y, z)
{
    var yi = Math.floor(y);
    for (var dy = 2; dy >= -3; dy--)
    {
        var cy = yi + dy;
        try {
            var b1 = world.getBlock(x, cy, z);
            var b2 = world.getBlock(x, cy + 1, z);
            var b3 = world.getBlock(x, cy + 2, z);
            if (!b1.isAir() && b2.isAir() && b3.isAir()) {
                return cy + 1;
            }
        } catch(e) {}
    }
    return y; // fallback
}
```
