# npcherobrinewhitegoku.js — walk() (satır 542)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function walk(npc, point, speed) {
    var path = navigator(npc);
    return typeof path.tryMoveToXYZ === "function"
        ? path.tryMoveToXYZ(point.x, point.y, point.z, speed)
        : path.func_75492_a(point.x, point.y, point.z, speed);
}
```
