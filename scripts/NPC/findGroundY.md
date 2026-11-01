# NPC.js — findGroundY() (satır 510)

[← NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function findGroundY(world, x, y, z) {
    var yi = Math.floor(y);
    for (var dy = 10; dy >= -10; dy--) {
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
    return y;
}
```
