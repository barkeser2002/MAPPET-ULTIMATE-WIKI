# gojo_purple.js — main() (satır 9)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

Parça 9/14 · [önceki](main-8.md) · [sonraki](main-10.md)

```javascript
            spawnFx("portal",       trx, tryy, trz, 30, 1.0, 1.0, 1.0, 0.4);
            spawnFx("dragonbreath", trx, tryy, trz, 25, 0.8, 0.8, 0.8, 0.05);
        }

        // === 4 KATMAN ANA PARTİKÜL ŞÖLENİ ===
        spawnFx("dragonbreath", px, py, pz, 120, 1.8, 1.8, 1.8, 0.05);
        spawnFx("witchMagic",   px, py, pz, 60, 2.5, 2.5, 2.5, 0.1);
        spawnFx("portal",       px, py, pz, 80, 1.5, 1.5, 1.5, 0.5);
        spawnFx("largesmoke",   px, py, pz, 30, 1.5, 1.5, 1.5, 0.05);

        // === DİNAMİK TÜNEL AÇMA, BLOK FIRLATMA VE SİHİRLİ REKONSTRÜKSİYON ===
        var bxStart = Math.floor(px - 3);
        var bxEnd   = Math.floor(px + 3);
        var byStart = Math.floor(py - 3);
        var byEnd   = Math.floor(py + 3);
        var bzStart = Math.floor(pz - 3);
        var bzEnd   = Math.floor(pz + 3);
        var blockDestroyedThisTick = false;

        for (var x = bxStart; x <= bxEnd; x++) {
            for (var y = byStart; y <= byEnd; y++) {
                for (var z = bzStart; z <= bzEnd; z++) {
                    var dx = x + 0.5 - px;
                    var dy = y + 0.5 - py;
                    var dz = z + 0.5 - pz;
                    if (dx*dx + dy*dy + dz*dz <= 9.0) { // Yarıçapı 3.0 olan küre
                        var blockState = world.getBlock(x, y, z);
                        var blockId = blockState.getBlockId();
                        var hasTile = (world.getTileEntity(x, y, z) !== null);
                        
                        if (blockId !== "minecraft:air" && blockId !== "minecraft:bedrock" && blockId !== "minecraft:barrier" && !hasTile) {
```
