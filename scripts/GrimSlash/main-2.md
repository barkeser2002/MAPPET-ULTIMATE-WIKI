# GrimSlash.js — main() (satır 1)

[← GrimSlash.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
                    var by = Math.floor(wy);
                    var bz = Math.floor(wz);

                    var blockState = world.getBlock(bx, by, bz);
                    if (!blockState) continue;
                    var blockId = blockState.getBlockId();
                    if (blockId === "minecraft:air" || blockId === "minecraft:bedrock" || blockId === "minecraft:barrier") continue;

                    // bloğu kır ve geri getir
                    (function(rbx, rby, rbz, rState)
                    {
                        world.setBlock(mappet.createBlockState("minecraft:air", 0), rbx, rby, rbz);
                        ctx.scheduleScript(100, function(ctx2)
                        {
                            if (ctx2.getWorld().getBlock(rbx, rby, rbz).getBlockId() === "minecraft:air")
                                ctx2.getWorld().setBlock(rState, rbx, rby, rbz);
                        });
                    })(bx, by, bz, blockState);
                }
            }
        }

        // ileri doğru 70 blok kesik devam ediyor
        var kesikAdim = 0;
        var kesikHiz = 2;
        var maxKesik = 70;
        var hittenler = {};

        function kesikLoop(ctx2)
        {
            if (kesikAdim * kesikHiz >= maxKesik) return;

            var ilerlemeMesafe = kesikAdim * kesikHiz;

            for (var rl = -genislikX; rl <= genislikX; rl++)
            {
                for (var ud = -genislikY; ud <= genislikY; ud++)
                {
                    var wx = playerPos.x + fwdX * ilerlemeMesafe + rightX * rl;
                    var wy = playerPos.y + 1 + ud;
```
