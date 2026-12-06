# npcherobrinewhitegoku.js — areaLoaded() (satır 600)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function areaLoaded(world, point) {
    if (!point) return false;

    for (var x = -3; x <= 3; x += 3) {
        for (var z = -3; z <= 3; z += 3) {
            if (!world.getBlock(point.x + x, point.y, point.z + z)) return false;
        }
    }

    return true;
}
```
