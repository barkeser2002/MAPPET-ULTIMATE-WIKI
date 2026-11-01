# ezoic_viltrumite.js — destroyCrater() (satır 103)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

```javascript
function destroyCrater(ctx, cx, cy, cz, radius) {
    var w = ctx.getWorld();
    var airState = mappet.createBlockState("minecraft:air", 0);
    var r2 = radius * radius;
    var scan = Math.ceil(radius);
    for (var bx = -scan; bx <= scan; bx++) {
        for (var by = -scan; by <= scan; by++) {
            for (var bz = -scan; bz <= scan; bz++) {
                var d2 = bx*bx + by*by + bz*bz;
                if (d2 > r2) continue;
                var xi = Math.floor(cx) + bx, yi = Math.floor(cy) + by, zi = Math.floor(cz) + bz;
                try {
                    var bs = w.getBlock(xi, yi, zi);
                    if (!bs) continue;
                    var bid = bs.getBlockId();
                    if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") continue;
                    if (w.getTileEntity(xi, yi, zi) !== null) continue;
                    w.setBlock(airState, xi, yi, zi);
                    if (Math.random() < 0.30) {
                        var dist = Math.sqrt(d2); if (dist < 0.01) dist = 0.01;
                        var force = 0.4 + Math.random() * 0.4;
                        spawnSafeFB(ctx, xi+0.5, yi+0.5, zi+0.5, bid, bs.getMeta(),
                            (bx/dist)*force, 0.3+Math.random()*0.35, (bz/dist)*force);
                    }
                    scheduleRestore(ctx, xi, yi, zi, bs);
                } catch (e) {}
            }
        }
    }
}
```
