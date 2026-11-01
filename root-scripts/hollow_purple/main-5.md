# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 5/13 · [önceki](main-4.md) · [sonraki](main-6.md)

```javascript
            })(st);
        }
    }

    // ---------- Blok kayıt + geri yükleme ----------
    var savedBlocks = [];
    var savedMap    = {};

    // Belirli bir küre içindeki blokları yık + kaydet
    function destroySphere(ox, oy, oz, radius) {
        var r2   = radius * radius;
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
                                var bs  = world.getBlock(bxi, byi, bzi);
                                var bid = bs.getBlockId();
                                if (bid !== "minecraft:air" && bid !== "minecraft:bedrock" && bid !== "minecraft:barrier") {
                                    savedBlocks.push({ x: bxi, y: byi, z: bzi, s: bs });
                                    savedMap[key] = true;
                                    world.setBlock(airState, bxi, byi, bzi);
                                }
                            } catch (e) {}
                        }
                    }
                }
            }
        }
    }

    // Dalga dalga geri yükleme (yakından uzağa)
    function restoreBatch(ctx, startIdx) {
        var w2  = ctx.getWorld();
```
