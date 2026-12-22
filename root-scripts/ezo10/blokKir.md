# ezo10.js — blokKir() (satır 398)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  PATLAMA, BLOK DAĞITMA, 1000 HASAR & 10 SANİYE SONRA BLOK GERİ GETİRME
// =====================================================================
function blokKir(w, x, y, z) {
    try {
        if (w.setBlockWithNotify) {
            w.setBlockWithNotify(x, y, z, "minecraft:air", 0);
            return;
        }
    } catch (e1) {}

    try {
        w.setBlock(x, y, z, "minecraft:air", 0);
    } catch (e2) {}

    try {
        if (w.getMinecraftWorld) {
            var mcW = w.getMinecraftWorld();
            var BlockPos = Java.type("net.minecraft.util.math.BlockPos");
            var Blocks = Java.type("net.minecraft.init.Blocks");
            mcW.setBlockState(new BlockPos(x, y, z), Blocks.AIR.getDefaultState(), 3);
        }
    } catch (e3) {}
}
```
