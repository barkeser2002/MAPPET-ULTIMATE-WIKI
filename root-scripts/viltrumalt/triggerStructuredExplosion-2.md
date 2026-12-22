# viltrumalt.js — triggerStructuredExplosion() (satır 70)

[← viltrumalt.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](triggerStructuredExplosion.md)

```javascript
    // ÇEKİRDEK: ayağın altında, kenarları pürüzlü (düzgün olmayan) bir çukur
    var coreR = SPELL_CONFIG.CORE_RADIUS;
    for (var dx = -coreR; dx <= coreR; dx++) {
        for (var dz = -coreR; dz <= coreR; dz++) {
            for (var dy = -1; dy <= 2; dy++) {
                var dist = Math.sqrt(dx * dx + dz * dz + dy * dy * 1.3);
                var edgeNoise = (Math.random() - 0.5) * 1.6; // kenarı pürüzlendiren rastgelelik
                if (dist + edgeNoise <= coreR) {
                    carve(tx + dx, ty + dy, tz + dz);
                }
            }
        }
    }

    // DALLAR: merkezden dışa ve aşağıya doğru rastgele yürüyen kök benzeri tüneller
    var branchCount = SPELL_CONFIG.BRANCH_MIN +
        Math.floor(Math.random() * (SPELL_CONFIG.BRANCH_MAX - SPELL_CONFIG.BRANCH_MIN + 1));

    for (var i = 0; i < branchCount; i++) {
        var angle = Math.random() * Math.PI * 2;
        var dir = {
            x: Math.cos(angle),
            y: -(0.25 + Math.random() * 0.55),
            z: Math.sin(angle)
        };
        var steps = SPELL_CONFIG.BRANCH_STEPS + Math.floor(Math.random() * 3);
        growBranch(carve, tx + 0.5, ty + 0.5, tz + 0.5, dir, steps, SPELL_CONFIG.BRANCH_RADIUS, 0);
    }

    c.setValue("blocksToRestore", blocks);
    c.setValue("blocksIdList", idList);
    c.setValue("currentRestoreY", minY);
    c.setValue("maxRestoreY", maxY);

    // Toplanan tüm blokları havaya çevirerek çukuru aç
    for (var b = 0; b < blocks.length; b += 5) {
        world.setBlock(mappet.createBlockState("minecraft:air", 0), blocks[b], blocks[b + 1], blocks[b + 2]);
    }
}
```
