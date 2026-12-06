# npcherobrinewhitegoku.js — ground() (satır 367)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function ground(world, point, height) {
    var x = Math.floor(point.x);
    var z = Math.floor(point.z);
    var base = Math.floor(point.y);
    var offsets = [0, 1, -1, 2, -2];

    for (var i = 0; i < offsets.length; i++) {
        if (Math.abs(offsets[i]) > height) continue;
        var y = base + offsets[i];
        if (y < 1 || y > 254) continue;

        var floor = world.getBlock(x, y - 1, z);
        var a = world.getBlock(x, y, z);
        var b = world.getBlock(x, y + 1, z);

        if (floor && floor.isOpaque() && String(floor.getBlockId()) !== "minecraft:magma" &&
            a && a.isAir() && b && b.isAir()) {
            return {x: x + 0.5, y: y, z: z + 0.5};
        }
    }

    return null;
}
```
