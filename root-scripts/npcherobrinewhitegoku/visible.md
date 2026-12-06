# npcherobrinewhitegoku.js — visible() (satır 469)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function visible(world, a, b) {
    var from = position(a);
    var to = position(b);
    var ray = world.rayTraceBlock(from.x, from.y + a.getEyeHeight(), from.z,
        to.x, to.y + b.getEyeHeight() * 0.8, to.z);
    return !ray || !ray.isBlock();
}
```
