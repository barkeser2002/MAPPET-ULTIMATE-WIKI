# ezo10.js — blokKur() (satır 420)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
function blokKur(w, x, y, z, id, meta) {
    try {
        if (w.setBlockWithNotify) {
            w.setBlockWithNotify(x, y, z, id, meta);
            return;
        }
    } catch (e1) {}

    try {
        w.setBlock(x, y, z, id, meta);
    } catch (e2) {}

    try {
        if (w.getMinecraftWorld) {
            var mcW = w.getMinecraftWorld();
            var BlockPos = Java.type("net.minecraft.util.math.BlockPos");
            var Block = Java.type("net.minecraft.block.Block");
            var blk = Block.getBlockFromName(id);
            if (blk) {
                var state = blk.getStateFromMeta ? blk.getStateFromMeta(meta) : blk.getDefaultState();
                mcW.setBlockState(new BlockPos(x, y, z), state, 3);
            }
        }
    } catch (e3) {}
}
```
