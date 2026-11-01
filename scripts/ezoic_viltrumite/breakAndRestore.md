# ezoic_viltrumite.js — breakAndRestore() (satır 135)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

```javascript
function breakAndRestore(ctx, x, y, z) {
    var w = ctx.getWorld();
    try {
        var bs = w.getBlock(x, y, z);
        if (!bs) return;
        var bid = bs.getBlockId();
        if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") return;
        if (w.getTileEntity(x, y, z) !== null) return;
        w.setBlock(mappet.createBlockState("minecraft:air", 0), x, y, z);
        scheduleRestore(ctx, x, y, z, bs);
    } catch (e) {}
}
```
