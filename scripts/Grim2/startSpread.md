# Grim2.js — startSpread() (satır 189)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](startSpread-2.md)

```javascript
function startSpread(c, p, targetState, spec) {
    var world = c.getWorld();
    var pos = p.getPosition();
    var cx = Math.floor(pos.x);
    var cy = Math.floor(pos.y) - 1;
    var cz = Math.floor(pos.z);

    var buckets = [];
    for (var i = 0; i <= SPREAD_TICKS; i++) buckets.push([]);

    var idMap = {};
    var idList = [];
    var tileList = [];
    var changed = 0;
    var skippedAir = 0;
    var r2 = RADIUS * RADIUS;

    for (var dx = -RADIUS; dx <= RADIUS; dx++) {
        for (var dy = -RADIUS; dy <= RADIUS; dy++) {
            for (var dz = -RADIUS; dz <= RADIUS; dz++) {
                var d2 = dx * dx + dy * dy + dz * dz;
                if (d2 > r2) continue;

                var x = cx + dx;
                var y = cy + dy;
                var z = cz + dz;
                if (y < 0 || y > 255) continue;

                var state = world.getBlock(x, y, z);
                if (!state || state.isAir()) {
                    skippedAir++;
                    continue;
                }

                if (state.getBlockId() === targetState.getBlockId() && state.getMeta() === targetState.getMeta()) {
                    continue;
                }

                var id = state.getBlockId();
                var idIdx = idMap[id];
                if (idIdx === undefined) {
                    idIdx = idList.length;
                    idMap[id] = idIdx;
                    idList.push(id);
                }

                var tileIdx = -1;
                try {
                    if (world.hasTileEntity(x, y, z)) {
                        var tile = world.getTileEntity(x, y, z);
                        if (tile) {
```
