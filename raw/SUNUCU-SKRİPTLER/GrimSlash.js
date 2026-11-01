function main(c)
{
    var player = c.getSubject();
    var world = c.getWorld();
    var pos = player.getPosition();
    var look = player.getLook();
    var yaw = player.getYaw() * Math.PI / 180;
    var pitch = player.getPitch() * Math.PI / 180;

    // animasyon eventi
    c.executeCommand("mp event trigger " + player.getName() + " grimanimation");

    // 60 tick bekle sonra kesik
    c.scheduleScript(60, function(ctx)
    {
        var playerPos = player.getPosition();

        // sweep attack alanı: sağa sola 7, öne arkaya 7, aşağı yukarı 4
        var genislikX = 7;
        var genislikZ = 7;
        var genislikY = 4;

        // yaw bazlı sağ vektör
        var rightX = Math.cos(yaw);
        var rightZ = Math.sin(yaw);
        // ileri vektör
        var fwdX = -Math.sin(yaw);
        var fwdZ = Math.cos(yaw);

        var hasar = false;

        // sweep particle + blok kırma
        for (var fw = -genislikZ; fw <= genislikZ; fw++)
        {
            for (var rl = -genislikX; rl <= genislikX; rl++)
            {
                for (var ud = -genislikY; ud <= genislikY; ud++)
                {
                    var wx = playerPos.x + fwdX * fw + rightX * rl;
                    var wy = playerPos.y + 1 + ud;
                    var wz = playerPos.z + fwdZ * fw + rightZ * rl;

                    // sweep partikülü
                    var sweepType = mappet.getParticleType("sweepAttack");
                    if (sweepType)
                        world.spawnParticles(sweepType, true, wx, wy, wz, 1, 0, 0, 0, 0);

                    // blok kırma
                    var bx = Math.floor(wx);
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
                    var wz = playerPos.z + fwdZ * ilerlemeMesafe + rightZ * rl;

                    // sweep partikülü
                    var sweepType = mappet.getParticleType("sweepAttack");
                    if (sweepType)
                        ctx2.getWorld().spawnParticles(sweepType, true, wx, wy, wz, 1, 0, 0, 0, 0);

                    // blok kırma devam
                    var bx = Math.floor(wx);
                    var by = Math.floor(wy);
                    var bz = Math.floor(wz);

                    var blockState = ctx2.getWorld().getBlock(bx, by, bz);
                    if (!blockState) continue;
                    var blockId = blockState.getBlockId();
                    if (blockId === "minecraft:air" || blockId === "minecraft:bedrock" || blockId === "minecraft:barrier") continue;

                    (function(rbx, rby, rbz, rState)
                    {
                        ctx2.getWorld().setBlock(mappet.createBlockState("minecraft:air", 0), rbx, rby, rbz);
                        ctx2.scheduleScript(100, function(ctx3)
                        {
                            if (ctx3.getWorld().getBlock(rbx, rby, rbz).getBlockId() === "minecraft:air")
                                ctx3.getWorld().setBlock(rState, rbx, rby, rbz);
                        });
                    })(bx, by, bz, blockState);
                }
            }

            // o bölgedeki oyunculara event
            var merkX = playerPos.x + fwdX * ilerlemeMesafe;
            var merkY = playerPos.y + 1;
            var merkZ = playerPos.z + fwdZ * ilerlemeMesafe;

            var entities = ctx2.getWorld().getEntities(merkX, merkY, merkZ, genislikX + 1);
            for (var i = 0; i < entities.size(); i++)
            {
                var e = entities.get(i);
                if (!e || !e.isLivingBase()) continue;
                if (e.isSame(player)) continue;

                var uid = e.isPlayer ? (e.isPlayer() ? e.getName() : null) : null;
                if (!uid) continue;
                if (hittenler[uid]) continue;

                hittenler[uid] = true;
                ctx2.executeCommand("mp event trigger " + uid + " grimslashbig");
            }

            kesikAdim++;
            ctx2.scheduleScript(1, kesikLoop);
        }

        ctx.scheduleScript(1, kesikLoop);

        // ses efekti
        world.playSound("minecraft:entity.player.attack.sweep", playerPos.x, playerPos.y, playerPos.z, 2.0, 0.8);
        world.playSound("minecraft:entity.lightning.thunder", playerPos.x, playerPos.y, playerPos.z, 1.5, 1.2);
    });
}