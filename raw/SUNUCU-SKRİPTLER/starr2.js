function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world = c.getWorld();
    var look = player.getLook();
    var pPos = player.getPosition();
    var eyeH = player.getEyeHeight();

    var startX = pPos.x;
    var startY = pPos.y + eyeH - 0.4;
    var startZ = pPos.z;

    function spawnFx(ctx, name, x, y, z, count, dx, dy, dz, speed) {
        var type = mappet.getParticleType(name);
        if (type) ctx.getWorld().spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }

    var cfg = {
        absorbRadius: 25,
        expRadius: 12,
        damage: 100.0,
        launchForce: 2.6,
        chargeTicks: 25
    };

    var lightBlocks = ["minecraft:torch", "minecraft:wall_torch", "minecraft:glowstone", "minecraft:sea_lantern", "minecraft:lantern"];
    var airState = mappet.createBlockState("minecraft:air", 0);
    var absorbed = 0;

    // --- 1. AŞAMA: ULTRA IŞIK EMİLİMİ ---
    for (var x = -cfg.absorbRadius; x <= cfg.absorbRadius; x++) {
        for (var y = -cfg.absorbRadius; y <= cfg.absorbRadius; y++) {
            for (var z = -cfg.absorbRadius; z <= cfg.absorbRadius; z++) {
                if (x*x + y*y + z*z > cfg.absorbRadius*cfg.absorbRadius) continue;
                var tx = Math.floor(startX + x), ty = Math.floor(startY + y), tz = Math.floor(startZ + z);
                var bs = world.getBlock(tx, ty, tz);
                if (bs && lightBlocks.indexOf(bs.getBlockId()) !== -1) {
                    world.setBlock(airState, tx, ty, tz);
                    absorbed++;
                }
            }
        }
    }

    if (absorbed === 0) absorbed = 5; // Çevrede ışık yoksa bile büyü çalışsın

    // --- 2. AŞAMA: SİNEMATİK ŞARJ VE ÇİFT SARMAL ANİMASYONU ---
    world.playSound("minecraft:block.beacon.activate", startX, startY, startZ, 3.0, 0.5);
    world.playSound("minecraft:entity.illusion_illager.prepare_mirror", startX, startY, startZ, 2.5, 1.2);

    for (var t = 0; t < cfg.chargeTicks; t++) {
        (function(tick) {
            c.scheduleScript(tick, function(ctx) {
                var p = ctx.getPlayer();
                if (!p) return;
                var pos = p.getPosition();
                
                // Baş üstünde biriken enerji küresi
                spawnFx(ctx, "endRod", pos.x, pos.y + eyeH + 0.5, pos.z, 3, 0.2, 0.2, 0.2, 0.05);
                
                // Merkeze doğru emilen parçacıklar
                var ox = (Math.random() - 0.5) * 6;
                var oy = (Math.random() - 0.5) * 6;
                var oz = (Math.random() - 0.5) * 6;
                spawnFx(ctx, "portal", pos.x + ox, pos.y + 1 + oy, pos.z + oz, 0, -ox*0.2, -oy*0.2, -oz*0.2, 0.6);

                // Gövdeyi saran kusursuz çift sarmal (Double-Helix)
                for (var k = 0; k < 4; k++) {
                    var f = tick + k/4;
                    var angle = f * 0.4;
                    var r = 0.6 + 0.4 * Math.sin(f * 0.1);
                    var height = ((f % 15) / 15) * 2.2;
                    
                    var cx1 = pos.x + r * Math.cos(angle);
                    var cz1 = pos.z + r * Math.sin(angle);
                    spawnFx(ctx, "endRod", cx1, pos.y + height, cz1, 1, 0, 0, 0, 0);

                    var cx2 = pos.x + r * Math.cos(angle + Math.PI);
                    var cz2 = pos.z + r * Math.sin(angle + Math.PI);
                    spawnFx(ctx, "firework", cx2, pos.y + height, cz2, 1, 0, 0, 0, 0);
                }
                if (tick % 6 === 0) ctx.getWorld().playSound("minecraft:entity.experience_orb.pickup", pos.x, pos.y + 1, pos.z, 0.5, 1.5);
            });
        })(t);
    }

    // --- 3. AŞAMA: PLAZMA KİRİŞİ VE HEDEF BULMA ---
    c.scheduleScript(cfg.chargeTicks, function(ctx) {
        var p = ctx.getPlayer();
        if (!p) return;
        var w = ctx.getWorld();
        
        var curX = p.getPosition().x;
        var curY = p.getPosition().y + p.getEyeHeight() - 0.4;
        var curZ = p.getPosition().z;
        var lk = p.getLook();

        w.playSound("minecraft:entity.wither.shoot", curX, curY, curZ, 3.5, 1.4);
        w.playSound("minecraft:entity.firework.launch", curX, curY, curZ, 2.0, 0.8);

        var hitX = curX, hitY = curY, hitZ = curZ;
        var maxDist = 45;
        
        // Yoğunlaştırılmış ışın çizgisi interpolasyonu
        for (var d = 0; d < maxDist; d += 0.25) {
            hitX = curX + lk.x * d;
            hitY = curY + lk.y * d;
            hitZ = curZ + lk.z * d;

            if (Math.floor(d) % 2 === 0) {
                spawnFx(ctx, "endRod", hitX, hitY, hitZ, 2, 0.05, 0.05, 0.05, 0.01);
                spawnFx(ctx, "cloud", hitX, hitY, hitZ, 1, 0.0, 0.0, 0.0, 0.0);
            }

            var bs = w.getBlock(Math.floor(hitX), Math.floor(hitY), Math.floor(hitZ));
            if (bs && bs.getBlockId() !== "minecraft:air" && bs.getBlockId() !== "minecraft:water") break;
        }
        triggerApocalypse(hitX, hitY, hitZ, ctx, p, cfg);
    });

    // --- 4. AŞAMA: KIYAMET PATLAMASI VE DALGALI GERİ YÜKLEME ---
    function triggerApocalypse(cx, cy, cz, ctx, caster, config) {
        var w = ctx.getWorld();
        
        // Katmanlı ses kombinasyonu (Bass Drop)
        w.playSound("minecraft:entity.generic.explode", cx, cy, cz, 7.0, 0.6);
        w.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, 5.0, 0.8);
        w.playSound("minecraft:entity.enderdragon.death", cx, cy, cz, 3.0, 1.5);

        spawnFx(ctx, "flash", cx, cy, cz, 4, 0.5, 0.5, 0.5, 0.0);
        spawnFx(ctx, "hugeexplosion", cx, cy, cz, 5, 2.0, 2.0, 2.0, 0.1);

        // Dinamik Genişleyen Şok Dalgası Animasyonu (Shockwave)
        for (var rStep = 1; rStep <= config.expRadius; rStep += 2) {
            (function(radius) {
                ctx.scheduleScript(Math.floor(radius / 2), function(cctx) {
                    var count = radius * 4;
                    for (var i = 0; i < count; i++) {
                        var angle = (i / count) * 2 * Math.PI;
                        var px = cx + radius * Math.cos(angle);
                        var pz = cz + radius * Math.sin(angle);
                        spawnFx(cctx, "endRod", px, cy + 0.2, pz, 1, 0, 0.1, 0, 0.02);
                        if (Math.random() < 0.3) spawnFx(cctx, "firework", px, cy + 0.2, pz, 1, 0, 0, 0, 0);
                    }
                });
            })(rStep);
        }

        // Hasar, Körlük ve Muazzam İtme Kuvveti
        var targets = w.getEntities(cx, cy, cz, config.expRadius + 3);
        for (var m = 0; m < targets.size(); m++) {
            var tgt = targets.get(m);
            if (tgt.isSame(caster) || !tgt.isLivingBase()) continue;

            tgt.damage(config.damage);
            ctx.executeCommand("effect give " + tgt.getName() + " minecraft:blindness 6 0");

            var dx = tgt.getPosition().x - cx, dy = tgt.getPosition().y - cy, dz = tgt.getPosition().z - cz;
            var dist = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1;
            tgt.addMotion((dx / dist) * config.launchForce, (dy / dist) * config.launchForce + 0.8, (dz / dist) * config.launchForce);
        }

        // Blokları Hafızaya Alma ve Katmanlı (Wave) Restorasyon
        var backup = {};
        var minY = 256, maxY = 0;

        for (var x = -config.expRadius; x <= config.expRadius; x++) {
            for (var y = -config.expRadius; y <= config.expRadius; y++) {
                for (var z = -config.expRadius; z <= config.expRadius; z++) {
                    if (x*x + y*y + z*z > config.expRadius*config.expRadius) continue;

                    var bx = Math.floor(cx + x), by = Math.floor(cy + y), bz = Math.floor(cz + z);
                    if (by < 0 || by > 255) continue;

                    var bs = w.getBlock(bx, by, bz);
                    if (!bs || bs.getBlockId() === "minecraft:air" || bs.getBlockId() === "minecraft:bedrock") continue;

                    if (by < minY) minY = by;
                    if (by > maxY) maxY = by;

                    if (!backup[by]) backup[by] = [];
                    backup[by].push({x: bx, y: by, z: bz, state: bs});
                    w.setBlock(airState, bx, by, bz);
                }
            }
        }

        // Aşağıdan yukarıya doğru saniyede 1-2 katman yüklenen büyü efekti
        var delayCounter = 90; // Patlamadan 4.5 saniye sonra başlar
        for (var currentY = minY; currentY <= maxY; currentY++) {
            if (!backup[currentY]) continue;
            (function(layerY, delay) {
                ctx.scheduleScript(delay, function(cctx) {
                    var list = backup[layerY];
                    var ww = cctx.getWorld();
                    for (var k = 0; k < list.length; k++) {
                        var b = list[k];
                        ww.setBlock(b.state, b.x, b.y, b.z);
                        if (Math.random() < 0.05) spawnFx(cctx, "endRod", b.x, b.y + 0.5, b.z, 1, 0, 0, 0, 0);
                    }
                    ww.playSound("minecraft:block.chorus_flower.grow", cx, layerY, cz, 1.5, 1.3);
                });
            })(currentY, delayCounter);
            delayCounter += 2; // Katmanlar arası 2 tick bekleme
        }
    }
}