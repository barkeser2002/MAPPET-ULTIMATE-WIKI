function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world = c.getWorld();
    var cx = Math.floor(player.getPosition().x);
    var cy = Math.floor(player.getPosition().y);
    var cz = Math.floor(player.getPosition().z);

    function spawnFx(ctx, name, x, y, z, count, dx, dy, dz, speed) {
        var w = ctx.getWorld();
        var type = mappet.getParticleType(name);
        if (type && w) w.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }

    var radius = 30; 
    var targetBlocks = ["athenastudios:worldbuster"];
    var airState = mappet.createBlockState("minecraft:air", 0);
    var blocksAbsorbed = 0;

    // --- 1. AŞAMA: WORLD BUSTER BLOKLARINI EMME ---
    for (var x = -radius; x <= radius; x++) {
        for (var y = -radius; y <= radius; y++) {
            for (var z = -radius; z <= radius; z++) {
                if (x*x + y*y + z*z > radius*radius) continue; 
                
                var tx = cx + x; 
                var ty = cy + y; 
                var tz = cz + z;
                
                var bs = world.getBlock(tx, ty, tz);
                if (!bs) continue;
                
                if (targetBlocks.indexOf(bs.getBlockId()) !== -1) {
                    world.setBlock(airState, tx, ty, tz);
                    if (Math.random() < 0.15) {
                        world.playSound("minecraft:block.fire.extinguish", tx, ty, tz, 0.5, 1.0);
                    }
                    blocksAbsorbed++;
                }
            }
        }
    }

    // --- GÜÇ DEVREYE GİRİYOR ---
    if (blocksAbsorbed > 0) {
        world.playSound("minecraft:block.beacon.deactivate", cx, cy, cz, 4.0, 0.5);
        world.playSound("minecraft:entity.illusion_illager.prepare_mirror", cx, cy + 1.0, cz, 1.0, 1.3);
        
        // Etraftaki oyuncuları listeye alıyoruz (Yazı ve ses efektleri için)
        var affectedPlayers = [];
        var entities = world.getEntities(cx, cy, cz, radius);
        for (var i = 0; i < entities.size(); i++) {
            var ent = entities.get(i);
            if (ent.isPlayer()) {
                affectedPlayers.push(ent.getName());
            }
        }

        // İSTEDİĞİN ÖZEL ALARM SESİ DEVREYE GİRİYOR
        c.executeCommand("playsound athenastudios:alarm ambient @a[r=30] " + cx + " " + cy + " " + cz + " 999 0.8");

        var orbitDuration = 200; // 10 Saniyelik şarj süresi (200 Tick)
        var expRadius = 40;     
        
        // --- 2. AŞAMA: SARMAL ANİMASYONU VE YANIP SÖNEN (FLASH) YAZI SİSTEMİ ---
        for (var t = 0; t < orbitDuration; t++) {
            (function(tick) {
                c.scheduleScript(tick, function(ctx) {
                    var cp = ctx.getPlayer();
                    if (!cp) return; 
                    var pos = cp.getPosition();

                    // YANIP SÖNME EFEKTİ: Her 20 tick'te (1 saniyede) bir yazıyı gösterip anında yok eder
                    if (tick % 20 === 0) {
                        for (var p = 0; p < affectedPlayers.length; p++) {
                            var pName = affectedPlayers[p];
                            // 0 fade-in, 10 tick ekranda kalma, 0 fade-out (Böylece çıkıp söner)
                            ctx.executeCommand("title " + pName + " times 0 10 0");
                            ctx.executeCommand('title ' + pName + ' title {"text":"Worldbuster PATLIYOR!!","color":"red","bold":true}');
                        }
                    }

                    // Çift sarmal parçacık efekti dönmeye devam eder
                    for (var k = 0; k < 6; k++) {
                        var tFactor = tick + k / 6;
                        var angle = tFactor * 0.35;
                        var r = 0.5 + 1.2 * Math.abs(Math.sin(tFactor * 0.08));
                        var relativeHeight = ((tFactor % 30) / 30) * 2.1;
                        var py = pos.y + relativeHeight;

                        var px1 = pos.x + r * Math.cos(angle);
                        var pz1 = pos.z + r * Math.sin(angle);
                        spawnFx(ctx, "flame", px1, py, pz1, 1, 0, 0, 0, 0);
                        spawnFx(ctx, "endRod", px1, py, pz1, 1, 0, 0, 0, 0);

                        var px2 = pos.x + r * Math.cos(angle + Math.PI);
                        var pz2 = pos.z + r * Math.sin(angle + Math.PI);
                        spawnFx(ctx, "flame", px2, py, pz2, 1, 0, 0, 0, 0);
                        spawnFx(ctx, "endRod", px2, py, pz2, 1, 0, 0, 0, 0);
                    }
                    
                    if (tick % 10 === 0) {
                        ctx.getWorld().playSound("minecraft:entity.experience_orb.pickup", pos.x, pos.y + 1.0, pos.z, 0.6, 1.6);
                    }
                });
            })(t);
        }

        // --- 3. AŞAMA: 10 SANİYE SONRA BÜYÜK PATLAMA ---
        c.scheduleScript(orbitDuration, function(ctx) {
            var cp = ctx.getPlayer();
            if (!cp) return;
            
            var w2 = ctx.getWorld();
            var pos = cp.getPosition();
            var ex = pos.x;
            var ey = pos.y;
            var ez = pos.z;
            
            w2.playSound("minecraft:entity.generic.explode", ex, ey, ez, 8.0, 0.5); 
            w2.playSound("minecraft:entity.lightning.thunder", ex, ey, ez, 8.0, 1.0);
            
            spawnFx(ctx, "hugeexplosion", ex, ey, ez, 40, 10.0, 10.0, 10.0, 0.2); 
            spawnFx(ctx, "flash", ex, ey, ez, 15, 5.0, 5.0, 5.0, 0.0); 
            spawnFx(ctx, "endRod", ex, ey, ez, 300, 12.0, 12.0, 12.0, 0.8); 

            // --- HASAR VE MUTLAK MUAFİYET KONTROLÜ ---
            var targets = w2.getEntities(ex, ey, ez, expRadius + 5);
            for (var m = 0; m < targets.size(); m++) {
                var target = targets.get(m);
                
                if (target.isSame(cp)) continue; 
                
                // zeta Patlamadan tamamen muaftır!
                if (target.getName() === "zeta") continue;
                
                if (target.isLivingBase()) {
                    target.damage(2000.0); 
                    
                    var dx = target.getPosition().x - ex;
                    var dy = target.getPosition().y - ey;
                    var dz = target.getPosition().z - ez;
                    var dist = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1;
                    target.addMotion((dx/dist)*4.5, (dy/dist)*3.0 + 1.5, (dz/dist)*4.5);
                }
            }

            // --- KATMANLI BLOK YOK ETME ---
            var airState2 = mappet.createBlockState("minecraft:air", 0);
            var backup = {};
            var minY = 256, maxY = 0;

            for (var bx = -expRadius; bx <= expRadius; bx++) {
                for (var by = -expRadius; by <= expRadius; by++) {
                    for (var bz = -expRadius; bz <= expRadius; bz++) {
                        if (bx*bx + by*by + bz*bz > expRadius*expRadius) continue;
                        
                        var tx = Math.floor(ex + bx);
                        var ty = Math.floor(ey + by);
                        var tz = Math.floor(ez + bz);
                        
                        if (ty < 0 || ty > 255) continue;

                        var bs = w2.getBlock(tx, ty, tz);
                        if (!bs || bs.getBlockId() === "minecraft:air" || bs.getBlockId() === "minecraft:bedrock") continue;
                        
                        if (ty < minY) minY = ty;
                        if (ty > maxY) maxY = ty;

                        if (!backup[ty]) backup[ty] = [];
                        backup[ty].push({x: tx, y: ty, z: tz, state: bs});
                        
                        w2.setBlock(airState2, tx, ty, tz);
                    }
                }
            }

            // --- KATMANLI GERI YÜKLEME VE KORO SESİ ---
            var delayCounter = 80; 
            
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
                        ww.playSound("minecraft:block.chorus_flower.grow", ex, layerY, ez, 2.5, 1.3);
                    });
                })(currentY, delayCounter);
                
                delayCounter += 2; 
            }
        });
    }
}