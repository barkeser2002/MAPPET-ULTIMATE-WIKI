# sasara.js — triggerStructuredExplosion() (satır 146)

[← sasara.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](triggerStructuredExplosion-2.md)

```javascript
/**
 * Rastgele derinlikli TNT tipi cukur hesabi (orijinal mantik aynen).
 */
function triggerStructuredExplosion(c, targetX, targetY, targetZ) {
    var world = c.getWorld();
    var size = SPELL_CONFIG.SIZE_RADIUS;
    var maxDepth = SPELL_CONFIG.MAX_DEPTH;

    var minY = 999, maxY = -999;
    var blocks = [];
    var idMap = {}, idList = [];

    var tx = Math.floor(targetX), ty = Math.floor(targetY), tz = Math.floor(targetZ);

    for (var dx = -size; dx <= size; dx++) {
        for (var dz = -size; dz <= size; dz++) {

            var randVal = Math.random();
            var randomDepth = maxDepth;

            if (Math.abs(dx) === size || Math.abs(dz) === size) {
                if (randVal < 0.4) randomDepth = maxDepth - 2;
                else if (randVal < 0.8) randomDepth = maxDepth - 1;
            } else {
                if (randVal < 0.25) randomDepth = maxDepth - 1;
            }

            for (var dy = 0; dy > -randomDepth; dy--) {
                var bx_block = tx + dx;
                var by_block = ty + dy;
                var bz_block = tz + dz;

                if (by_block >= 0 && by_block <= 255) {
                    var state = world.getBlock(bx_block, by_block, bz_block);
                    if (state !== null && !state.isAir()) {
                        var id = state.getBlockId();

                        if (id !== "minecraft:bedrock") {
                            var idIdx = idMap[id];
                            if (idIdx === undefined) {
                                idIdx = idList.length;
                                idMap[id] = idIdx;
                                idList.push(id);
                            }
```
