# npcherobrinewhitegoku.js — moveUnit() (satır 549)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function moveUnit(world, npc, desired, alternate, speed) {
    var p = position(npc);
    var point = ground(world, desired, 2);
    if (point && gap(p, point) < 0.8) return stopPath(npc);
    if (point && walk(npc, point, speed)) return;
    var fallback = ground(world, alternate, 2);
    if (fallback && gap(p, fallback) >= 1 && walk(npc, fallback, speed)) return;
    stopPath(npc);
}
```
