# npcherobrinewhitegoku.js — playerMeleeVisible() (satır 586)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function playerMeleeVisible(world, npc, target) {
    var from = position(npc);
    var to = position(target);
    var box = target.getBoundingBox();
    var middle = (Number(box.minY) + Number(box.maxY)) / 2;
    var upper = Number(box.maxY) - 0.12;
    var eye = from.y + Number(npc.getEyeHeight());
    var centerRay = world.rayTraceBlock(from.x, eye, from.z, to.x, middle, to.z);
    if (!centerRay || !centerRay.isBlock()) return true;

    var upperRay = world.rayTraceBlock(from.x, eye, from.z, to.x, upper, to.z);
    return !upperRay || !upperRay.isBlock();
}
```
