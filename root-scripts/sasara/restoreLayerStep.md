# sasara.js — restoreLayerStep() (satır 216)

[← sasara.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * Katman katman hizli onarim (orijinal mantik aynen).
 */
function restoreLayerStep(c) {
    var world = c.getWorld();
    var blocks = c.getValue("blocksToRestore");
    var idList = c.getValue("blocksIdList");
    var currentY = c.getValue("currentRestoreY");
    var maxY = c.getValue("maxRestoreY");

    if (blocks === null || idList === null || currentY === null || maxY === null) return;

    if (currentY > maxY) {
        return;
    }

    var len = blocks.length;
    for (var i = 0; i < len; i += 5) {
        var by = blocks[i + 1];
        if (by === currentY) {
            var bx = blocks[i], bz = blocks[i + 2];
            var idIdx = blocks[i + 3], meta = blocks[i + 4];

            var state = mappet.createBlockState(idList[idIdx], meta);
            world.setBlock(state, bx, by, bz);
        }
    }

    currentY++;
    c.setValue("currentRestoreY", currentY);
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_TICK_INTERVAL);
}
```
