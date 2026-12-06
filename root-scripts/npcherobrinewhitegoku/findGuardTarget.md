# npcherobrinewhitegoku.js — findGuardTarget() (satır 505)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function findGuardTarget(world, npc, anchor, data) {
    var p = position(npc);
    var r = CFG.tarama;
    var nearby = world.getEntities(anchor.x - r, anchor.y - 5, anchor.z - r,
        anchor.x + r, anchor.y + 5, anchor.z + r);
    var best = null;
    var shortest = r * r;

    for (var i = 0; i < nearby.size(); i++) {
        var target = nearby.get(i);
        if (!hostile(target, data, false)) continue;

        var to = position(target);
        var distance = gap(p, to);

        if (distance < shortest && gap(anchor, to) <= r * r &&
            visible(world, npc, target)) {
            best = target;
            shortest = distance;
        }
    }

    return best;
}
```
