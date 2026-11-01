# ezoic_fly.js — destroyCrater() (satır 65)

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](destroyCrater-2.md)

```javascript
function destroyCrater(ctx, cx, cy, cz, radius) {
    var w = ctx.getWorld();
    var airState = mappet.createBlockState("minecraft:air", 0);
    var r2 = radius * radius;
    var scan = Math.ceil(radius);

    for (var bx = -scan; bx <= scan; bx++) {
        for (var by = -scan; by <= scan; by++) {
            for (var bz = -scan; bz <= scan; bz++) {
                var d2 = bx * bx + by * by + bz * bz;
                if (d2 > r2) continue;

                var xi = Math.floor(cx) + bx;
                var yi = Math.floor(cy) + by;
                var zi = Math.floor(cz) + bz;

                try {
                    var bs = w.getBlock(xi, yi, zi);
                    if (!bs) continue;
                    var bid = bs.getBlockId();
                    if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") continue;
                    if (w.getTileEntity(xi, yi, zi) !== null) continue;

                    var meta = bs.getMeta();
                    w.setBlock(airState, xi, yi, zi);

                    // %35 şansla blok uçsun
                    if (Math.random() < 0.35) {
                        var dist = Math.sqrt(d2);
                        if (dist < 0.01) dist = 0.01;
                        var force = 0.5 + Math.random() * 0.4;
                        spawnSafeFallingBlock(ctx,
                            xi + 0.5, yi + 0.5, zi + 0.5,
                            bid, meta,
                            (bx / dist) * force,
                            0.3 + Math.random() * 0.4,
                            (bz / dist) * force
                        );
                    }
```
