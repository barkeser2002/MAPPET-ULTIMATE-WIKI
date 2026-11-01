# ezoickalkan.js — karadelik() (satır 151)

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](karadelik.md) · [sonraki](karadelik-3.md)

```javascript
    function destroySphereAndSuck(ctx, ox, oy, oz, radius) {
        var r2 = radius * radius;
        var scan = Math.ceil(radius);
        for (var bdx = -scan; bdx <= scan; bdx++) {
            for (var bdy = -scan; bdy <= scan; bdy++) {
                for (var bdz = -scan; bdz <= scan; bdz++) {
                    if (bdx*bdx + bdy*bdy + bdz*bdz <= r2) {
                        var bxi = Math.floor(ox) + bdx;
                        var byi = Math.floor(oy) + bdy;
                        var bzi = Math.floor(oz) + bdz;
                        var key = bxi + "," + byi + "," + bzi;
                        if (!savedMap[key]) {
                            try {
                                var bs = w.getBlock(bxi, byi, bzi);
                                var bid = bs.getBlockId();
                                if (bid !== "minecraft:air" && bid !== "minecraft:bedrock" && bid !== "minecraft:barrier") {
                                    var meta = bs.getMeta();
                                    
                                    savedBlocks.push({ x: bxi, y: byi, z: bzi, s: bs });
                                    savedMap[key] = true;
                                    w.setBlock(airState, bxi, byi, bzi);
                                    
                                    // Bloğu uçan entity (falling block) olarak merkeze fırlat
                                    spawnSafeFallingBlockAndSuck(ctx, hitX, hitY, hitZ, bxi + 0.5, byi + 0.5, bzi + 0.5, bid, meta);
                                }
                            } catch (e) {}
                        }
                    }
                }
            }
```
