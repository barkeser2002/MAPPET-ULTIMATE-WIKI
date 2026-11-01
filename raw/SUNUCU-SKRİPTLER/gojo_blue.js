function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world = c.getWorld();

    var look = player.getLook();

    var px = player.getPosition().x;
    var py = player.getPosition().y + player.getEyeHeight();
    var pz = player.getPosition().z;

    var cx0 = px + look.x * 3;
    var cy0 = py + look.y * 3;
    var cz0 = pz + look.z * 3;

    var step = 0;
    var maxDistance = 35;
    var speed = 2.2;

    var pullRadius = 12.0;

    var restoredBlocks = [];

    function spawn(p, x, y, z, count) {
        var t = mappet.getParticleType(p);
        if (t) world.spawnParticles(t, true, x, y, z, count, 0.5, 0.5, 0.5, 0.05);
    }

    function saveBlock(x, y, z, state) {
        restoredBlocks.push({ x: x, y: y, z: z, state: state });
    }

    function restore(ctx) {
        for (var i = 0; i < restoredBlocks.length; i++) {
            (function(b) {
                ctx.scheduleScript(80, function(c2) {
                    c2.getWorld().setBlock(b.state, b.x, b.y, b.z);
                });
            })(restoredBlocks[i]);
        }
    }

    function loop(ctx) {

        var cx = cx0 + look.x * step;
        var cy = cy0 + look.y * step;
        var cz = cz0 + look.z * step;

        if (!ctx._t) ctx._t = 0;
        var t = ctx._t;

        // =========================
        // 🌪️ HORIZONTAL VORTEX BLUE
        // =========================

        for (var i = 0; i < 20; i++) {

            var p = i / 20;
            var angle = t * 0.6 + p * Math.PI * 6;

            var radius = 4.5 - p * 3.2;

            var x = cx + Math.cos(angle) * radius;
            var z = cz + Math.sin(angle) * radius;

            var y = cy + Math.sin(p * 3 + t * 0.4) * 0.6;

            spawn("magicCrit", x, y, z, 8);
            spawn("portal", x, y, z, 4);
        }

        for (var j = 0; j < 10; j++) {

            var a = (j / 10) * Math.PI * 2 - t * 0.5;

            var rr = 5.2;

            var x2 = cx + Math.cos(a) * rr;
            var z2 = cz + Math.sin(a) * rr;

            spawn("endRod", x2, cy + Math.sin(t * 0.3) * 0.2, z2, 2);
        }

        spawn("witchMagic", cx, cy, cz, 10);
        spawn("magicCrit", cx, cy, cz, 25);
        spawn("portal", cx, cy, cz, 15);
        spawn("portal", cx, cy, cz, 5);

        // =========================
        // ⚡ ENTITY PULL SYSTEM
        // =========================

        var entities = world.getEntities(cx, cy, cz, pullRadius);

        for (var i = 0; i < entities.size(); i++) {
            var e = entities.get(i);

            if (!e || e.isSame(player)) continue;
            if (e.getName && e.getName() === "Shadowx52_") continue;

            var ex = e.getPosition().x;
            var ey = e.getPosition().y;
            var ez = e.getPosition().z;

            var dx = cx - ex;
            var dy = cy - ey;
            var dz = cz - ez;

            var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (dist < 0.01) continue;

            var force = 3.0 * (1 - dist / pullRadius);

            e.addMotion(
                (dx / dist) * force,
                (dy / dist) * force,
                (dz / dist) * force
            );

            if (dist < 2.0) {
                e.damage(35);
            }
        }

        // =========================
        // 🧱 BLOCK PULL + SAVE
        // =========================

        var r = 3;

        for (var x = -r; x <= r; x++) {
            for (var y = -r; y <= r; y++) {
                for (var z = -r; z <= r; z++) {

                    var bx = Math.floor(cx + x);
                    var by = Math.floor(cy + y);
                    var bz = Math.floor(cz + z);

                    var state = world.getBlock(bx, by, bz);
                    if (!state) continue;

                    var id = state.getBlockId();

                    if (
                        id === "minecraft:air" ||
                        id === "minecraft:bedrock" ||
                        id === "minecraft:barrier"
                    ) continue;

                    saveBlock(bx, by, bz, state);

                    world.setBlock(
                        mappet.createBlockState("minecraft:air", 0),
                        bx, by, bz
                    );

                    spawn("magicCrit", bx + 0.5, by + 0.5, bz + 0.5, 4);
                }
            }
        }

        // =========================
        // 💥 END + RESTORE
        // =========================

        if (step > maxDistance) {

            world.playSound("minecraft:entity.generic.explode", cx, cy, cz, 1.2, 0.7);
            spawn("hugeexplosion", cx, cy, cz, 8);

            restore(ctx);

            return;
        }

        step += speed;
        ctx._t++;
        ctx.scheduleScript(1, loop);
    }

    c.scheduleScript(1, loop);
}