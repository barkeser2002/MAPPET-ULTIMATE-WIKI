# npcherobrinewhitegoku.js — aimedPlayer() (satır 292)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function aimedPlayer(owner, reach) {
    var at = position(owner);
    var start = {x: at.x, y: at.y + Number(owner.getEyeHeight()), z: at.z};
    var look = owner.getLook();
    var world = owner.getWorld();
    var entities = world.getEntities(at.x - reach, at.y - reach, at.z - reach,
        at.x + reach, at.y + reach, at.z + reach, true);
    var nearest = null;
    var best = reach + 0.001;

    for (var i = 0; i < entities.size(); i++) {
        var target = entities.get(i);
        if (!eligible(owner, target)) continue;

        var box = target.getBoundingBox();
        var distance = aimBoxDistance(start, look, box, reach);
        if (distance === null || distance >= best) continue;

        var ray = world.rayTraceBlock(start.x, start.y, start.z,
            start.x + look.x * distance, start.y + look.y * distance, start.z + look.z * distance);
        if (ray && ray.isBlock()) continue;
        best = distance;
        nearest = target;
    }
    return nearest;
}
```
