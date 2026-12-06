# portalgunwhiteezoic.js — portalReady() (satır 229)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalReady(world, p) {
    var x = Math.floor(p.x);
    var z = Math.floor(p.z);
    if (p.y < 1 || p.y > 254) return false;

    var floor = world.getBlock(x, p.y - 1, z);
    var feet = world.getBlock(x, p.y, z);
    var head = world.getBlock(x, p.y + 1, z);

    return !!(floor && floor.isOpaque() &&
        String(floor.getBlockId()) !== "minecraft:magma" &&
        feet && feet.isAir() && head && head.isAir());
}
```
