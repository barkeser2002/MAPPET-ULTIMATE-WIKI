// =====================================================================
// HOLLOW PURPLE (Kyoshiki: Murasaki) — Graphical Extravaganza Edition
// Mappet Item Trigger -> "Right Click" (Air Interaction) + "Entity Interact" + "On Attack"
// Bakılan yöne 30 blok ilerler, 8 blokluk yarıçaptaki herkesi yok eder,
// menzil sonunda imploze olur (içeri çöker). Sesler ve partiküller lokal duyulur.
// 1.12.2 Uyumlu, yüksek performanslı yerel API'ler kullanır.
// =====================================================================

function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world  = c.getWorld();
    var server = c.getServer();

    // ---------- Bakış vektörü + perpendicular axes ------------------
    var look  = player.getLook();
    var lookX = look.x, lookY = look.y, lookZ = look.z;

    // right: yatay düzlemde look'a dik
    var horizLen = Math.sqrt(lookX*lookX + lookZ*lookZ);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lookZ / horizLen; rightZ = -lookX / horizLen; }

    // up = look × right (orthonormal third axis)
    var upX = lookY * rightZ;
    var upY = lookZ * rightX - lookX * rightZ;
    var upZ = -lookY * rightX;

    // ---------- Oyuncu verileri ------------------------------------
    var pPos  = player.getPosition();
    var pName = player.getName();
    var eyeH  = player.getEyeHeight();

    // Enerjinin birleşeceği merkez (göz hizasının 3 blok önü)
    var bx = pPos.x + lookX * 3;
    var by = pPos.y + eyeH + lookY * 3;
    var bz = pPos.z + lookZ * 3;

    // ---------- Ayarlar --------------------------------------------
    var chargeDuration  = 40;    // 2 saniye şarj
    var maxDistance     = 30;    // ışın menzili (blok)
    var flightSpeed     = 2.0;   // blok / tick
    var killRadius      = 8.0;   // AOE yarıçapı
    var coreRadius      = 3.0;   // çekirdek tam-ölüm yarıçapı
    var implosionTicks  = 12;    // hiçliğe karışma süresi (cinematic implosion)

    // Ses seviyeleri (lokal yarıçapa göre dengelenmiştir)
    var VOL_IMPACT = 4.0;   // büyük patlamalar
    var VOL_AMB    = 1.5;   // ambient

    // ---------- 3D Morph cache -------------------------------------
    var blueMorph       = mappet.createMorph('{Name:"block",Block:"minecraft:lapis_block"}');
    var redMorph        = mappet.createMorph('{Name:"block",Block:"minecraft:redstone_block"}');
    var coreFlashMorph  = mappet.createMorph('{Name:"block",Block:"minecraft:diamond_block"}');
    var purpleMorph     = mappet.createMorph('{Name:"block",Block:"minecraft:purpur_block"}');
    var purpleCoreMorph = mappet.createMorph('{Name:"block",Block:"minecraft:obsidian"}');
    var ringMorph       = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');

    var airState = mappet.createBlockState("minecraft:air", 0);

    // ---------- Target (Vurulan Kişi) Çekme ve Dondurma Mekaniği ----
    var target = c.getObject();
    var hasTarget = (target && target.isLivingBase() && !target.isSame(player));

    if (hasTarget) {
        // Hedefi göz hizasının 5 blok önüne çek (Line of Fire / gravity well)
        var targetX = pPos.x + lookX * 5;
        var targetY = pPos.y + eyeH + lookY * 5 - 0.5;
        var targetZ = pPos.z + lookZ * 5;
        target.setPosition(targetX, targetY, targetZ);
        
        // Şarj süresince kaçamaması için Slowness ve Weakness ver
        var slowness = mappet.getPotion("slowness");
        var weakness = mappet.getPotion("weakness");
        if (slowness) target.applyPotion(slowness, 45, 10, false);
        if (weakness) target.applyPotion(weakness, 45, 10, false);
    }

    // ---------- Yardımcı: 1.12.2 Yerel Partikül Motoru -------------
    function spawnFx(particleName, x, y, z, count, dx, dy, dz, speed) {
        var type = mappet.getParticleType(particleName);
        if (type) {
            world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
        }
    }

    // ---------- Yardımcı: şok halkası (look'a dik düzlemde) --------
    function spawnShockRing(cx, cy, cz, radius, morph, expiration, twist) {
        var points = 12;
        for (var i = 0; i < points; i++) {
            var a  = (i / points) * Math.PI * 2 + twist;
            var ca = Math.cos(a), sa = Math.sin(a);
            var rx = cx + (rightX * ca + upX * sa) * radius;
            var ry = cy + (upY * sa) * radius;
            var rz = cz + (rightZ * ca + upZ * sa) * radius;
            world.displayMorph(morph, expiration, rx, ry, rz, (a * 180 / Math.PI), 0, 96, null);
        }
    }

    // ---------- Sinematik intro ------------------------------------
    player.sendTitleDurations(2, 30, 10);
    player.sendTitle("§5§lH O L L O W");

    // =================================================================
    // AŞAMA 1: ŞARJ - Mavi & Kırmızı çift sarmal + gravity well
    // =================================================================
    var t = 0;
    function chargeLoop(ctx) {
        if (t === 0) {
            // Gojo Japanese Voice Summoning lines (Auto-Installed Resource Pack)
            world.playSound("gojo:ao", bx, by, bz, 3.0, 1.0);
            world.playSound("gojo:blue", bx, by, bz, 3.0, 1.0);
            world.playSound("gojo:aka", bx, by, bz, 3.0, 1.0);
            world.playSound("gojo:red", bx, by, bz, 3.0, 1.0);
            world.playSound("gojo:chant", bx, by, bz, 3.0, 1.0);

            // Jujutsu Craft mod native voice lines (Sorcery Fight compatibility)
            world.playSound("jujutsucraft:ao", bx, by, bz, 3.0, 1.0);
            world.playSound("jujutsucraft:aka", bx, by, bz, 3.0, 1.0);

            // Vanilla summon sounds (cosmic hum / spatial warping)
            world.playSound("minecraft:entity.elder_guardian.curse", bx, by, bz, 1.2, 0.5);
            world.playSound("minecraft:block.portal.trigger", bx, by, bz, 1.5, 0.7);
        }

        if (t >= chargeDuration) {
            // PATLAMA ANI
            player.sendTitleDurations(0, 25, 15);
            player.sendTitle("§5§lH O L L O W");
            player.sendSubtitle("§d§lP U R P L E");

            // Gojo Japanese Voice Launching lines (Auto-Installed Resource Pack)
            world.playSound("gojo:purple", bx, by, bz, 4.0, 1.0);
            world.playSound("gojo:murasaki", bx, by, bz, 4.0, 1.0);
            world.playSound("gojo:hollow_purple", bx, by, bz, 4.0, 1.0);

            // Jujutsu Craft mod native voice lines (Sorcery Fight compatibility)
            world.playSound("jujutsucraft:murasaki", bx, by, bz, 4.0, 1.0);
            world.playSound("jujutsucraft:gokujo_murasaki", bx, by, bz, 4.0, 1.0);

            world.playSound("minecraft:entity.lightning.thunder", bx, by, bz, VOL_IMPACT, 0.8);
            world.playSound("minecraft:entity.wither.spawn",            bx, by, bz, VOL_IMPACT, 0.5);
            world.playSound("minecraft:entity.enderdragon_fireball.explode", bx, by, bz, VOL_IMPACT, 0.6);
            world.playSound("minecraft:entity.enderdragon.growl", bx, by, bz, VOL_IMPACT, 0.55);

            spawnFx("hugeexplosion", bx, by, bz, 5, 0.0, 0.0, 0.0, 0.1);
            spawnFx("largeexplode",  bx, by, bz, 3, 0.5, 0.5, 0.5, 0.0);
            spawnFx("endRod",        bx, by, bz, 80, 1.0, 1.0, 1.0, 0.6);

            // İlk şok halkası
            spawnShockRing(bx, by, bz, 2.0, ringMorph, 4, 0);

            ctx.scheduleScript(1, purpleLoop);
            return;
        }

        var angle    = t * 0.6;
        var progress = t / chargeDuration;
        var radius   = 4.0 * (1 - progress);

        // === HEDEFI MERKEZE ÇEKME VE SUSPEND ETME (GRAVITY WELL) ===
        if (hasTarget && target.isLivingBase()) {
            var tPos = target.getPosition();
            var tdx = bx - tPos.x;
            var tdy = by - (tPos.y + target.getHeight() * 0.5);
            var tdz = bz - tPos.z;
            var tDist = Math.sqrt(tdx*tdx + tdy*tdy + tdz*tdz);
            if (tDist > 0.1) {
                target.addMotion(tdx * 0.25, tdy * 0.25 + 0.1, tdz * 0.25);
            }
            target.setFallDistance(0);
            
            // Kurban etrafında girdap efektleri
            spawnFx("witchMagic", tPos.x, tPos.y + target.getHeight() * 0.5, tPos.z, 6, 0.3, 0.3, 0.3, 0.02);
            spawnFx("portal",     tPos.x, tPos.y + target.getHeight() * 0.5, tPos.z, 4, 0.2, 0.2, 0.2, 0.1);
        }

        // === ÇİFT MAVİ SARMAL (2 strand) ===
        for (var sa = 0; sa < 2; sa++) {
            var off = sa * Math.PI;
            var x1 = bx + Math.cos(angle + off) * radius;
            var y1 = by + Math.sin(t * 0.3 + off) * (radius * 0.4);
            var z1 = bz + Math.sin(angle + off) * radius;
            world.displayMorph(blueMorph, 3, x1, y1, z1, angle * 60, 0, 96, null);
            spawnFx("portal", x1, y1, z1, 6, 0.1, 0.1, 0.1, 0.02);
            spawnFx("endRod", x1, y1, z1, 3, 0.05, 0.05, 0.05, 0.01);
        }

        // === ÇİFT KIRMIZI SARMAL (zıt fazda) ===
        for (var sb = 0; sb < 2; sb++) {
            var off2 = sb * Math.PI + Math.PI / 2;
            var x2 = bx + Math.cos(angle + off2) * radius;
            var y2 = by - Math.sin(t * 0.3 + off2) * (radius * 0.4);
            var z2 = bz + Math.sin(angle + off2) * radius;
            world.displayMorph(redMorph, 3, x2, y2, z2, angle * 60, 0, 96, null);
            spawnFx("reddust", x2, y2, z2, 10, 0.1, 0.1, 0.1, 0.0);
            spawnFx("flame",   x2, y2, z2, 3, 0.05, 0.05, 0.05, 0.01);
        }

        // === GRAVITY WELL (dış halka gitgide daralır - emilme hissi) ===
        var gRadius = 5.0 * (1 - progress * 0.6);
        for (var g = 0; g < 8; g++) {
            var ga  = (g / 8) * Math.PI * 2 + t * 0.25;
            var gca = Math.cos(ga), gsa = Math.sin(ga);
            var gx = bx + (rightX * gca + upX * gsa) * gRadius;
            var gy = by + (upY * gsa) * gRadius;
            var gz = bz + (rightZ * gca + upZ * gsa) * gRadius;
            spawnFx("endRod",           gx, gy, gz, 2, 0, 0, 0, 0);
            spawnFx("enchantmenttable", gx, gy, gz, 3, 0, 0, 0, 0.5);
        }

        // === MERKEZ AURA (yarıdan sonra) ===
        if (t > chargeDuration * 0.4) {
            spawnFx("dragonbreath", bx, by, bz, 20, 0.3, 0.3, 0.3, 0.02);
            spawnFx("witchMagic",   bx, by, bz, 12, 0.4, 0.4, 0.4, 0.05);
        }

        // === ÇEKİRDEK PARLAMA (son %30) ===
        if (t > chargeDuration * 0.7) {
            world.displayMorph(coreFlashMorph, 2, bx, by, bz, t * 50, t * 30, 96, null);
        }

        // === YILDIRIM ÇATIRTILARI (son %40) ===
        if (t > chargeDuration * 0.6 && t % 4 === 0) {
            for (var lc = 0; lc < 3; lc++) {
                var la = Math.random() * Math.PI * 2;
                var ld = 1.5 + Math.random();
                var lx = bx + Math.cos(la) * ld;
                var ly = by + (Math.random() - 0.5) * 2;
                var lz = bz + Math.sin(la) * ld;
                spawnFx("fireworksSpark", lx, ly, lz, 6, 0.05, 0.05, 0.05, 0.15);
            }
            world.playSound("minecraft:entity.firework.blast", bx, by, bz, 1.2, 2.0);
        }

        // === YÜKSELEN AMBIENT SES (lokal) ===
        if (t % 8 === 0) {
            var pitchShift = 0.5 + progress * 1.5;
            world.playSound("minecraft:block.portal.ambient", bx, by, bz, VOL_AMB, pitchShift);
            player.playStaticSound("minecraft:block.beacon.ambient", 0.8, pitchShift);
        }

        t++;
        ctx.scheduleScript(1, chargeLoop);
    }

    // =================================================================
    // AŞAMA 2: MOR IŞIN - üç katmanlı küre + uydular + şok halkaları
    // =================================================================
    var pt = 0;
    var px = bx, py = by, pz = bz;
    var lastPx = bx, lastPy = by, lastPz = bz;

    function purpleLoop(ctx) {
        var distance = pt * flightSpeed;

        if (distance >= maxDistance) {
            ctx.scheduleScript(1, implosionLoop);
            return;
        }

        lastPx = px; lastPy = py; lastPz = pz;
        px += lookX * flightSpeed;
        py += lookY * flightSpeed;
        pz += lookZ * flightSpeed;

        // === ÜÇ KATMAN ANA KÜRE (her biri farklı yönde döner) ===
        world.displayMorph(purpleMorph,     3, px, py, pz,  pt * 30,  pt * 20, 96, null);
        world.displayMorph(purpleCoreMorph, 3, px, py, pz, -pt * 25,  pt * 15, 96, null);
        world.displayMorph(coreFlashMorph,  2, px, py, pz,  pt * 80, -pt * 50, 96, null);

        // === 3 ORBİTAL UYDU KÜRE (etrafında dönerler) ===
        for (var sat = 0; sat < 3; sat++) {
            var satA = (sat / 3) * Math.PI * 2 + pt * 0.5;
            var satR = 3.0;
            var sx = px + (rightX * Math.cos(satA) + upX * Math.sin(satA)) * satR;
            var sy = py + (upY * Math.sin(satA)) * satR;
            var sz = pz + (rightZ * Math.cos(satA) + upZ * Math.sin(satA)) * satR;
            world.displayMorph(purpleCoreMorph, 3, sx, sy, sz, pt * 60, pt * 30, 96, null);
            spawnFx("dragonbreath", sx, sy, sz, 10, 0.2, 0.2, 0.2, 0.02);
            spawnFx("portal",       sx, sy, sz, 8, 0.3, 0.3, 0.3, 0.4);
        }

        // === GENİŞLEYEN ŞOK HALKASI (her 3 tick) ===
        if (pt % 3 === 0) {
            spawnShockRing(px, py, pz, 4.5, ringMorph, 5, pt * 0.3);
        }

        // === İZ (TRAIL) — son adımdan şimdiye kadar 6 nokta ===
        for (var tr = 1; tr <= 6; tr++) {
            var f   = tr / 6;
            var trx = lastPx + (px - lastPx) * f;
            var tryy= lastPy + (py - lastPy) * f;
            var trz = lastPz + (pz - lastPz) * f;
            spawnFx("portal",       trx, tryy, trz, 30, 1.0, 1.0, 1.0, 0.4);
            spawnFx("dragonbreath", trx, tryy, trz, 25, 0.8, 0.8, 0.8, 0.05);
        }

        // === 4 KATMAN ANA PARTİKÜL ŞÖLENİ ===
        spawnFx("dragonbreath", px, py, pz, 120, 1.8, 1.8, 1.8, 0.05);
        spawnFx("witchMagic",   px, py, pz, 60, 2.5, 2.5, 2.5, 0.1);
        spawnFx("portal",       px, py, pz, 80, 1.5, 1.5, 1.5, 0.5);
        spawnFx("largesmoke",   px, py, pz, 30, 1.5, 1.5, 1.5, 0.05);

        // === DİNAMİK TÜNEL AÇMA, BLOK FIRLATMA VE SİHİRLİ REKONSTRÜKSİYON ===
        var bxStart = Math.floor(px - 3);
        var bxEnd   = Math.floor(px + 3);
        var byStart = Math.floor(py - 3);
        var byEnd   = Math.floor(py + 3);
        var bzStart = Math.floor(pz - 3);
        var bzEnd   = Math.floor(pz + 3);
        var blockDestroyedThisTick = false;

        for (var x = bxStart; x <= bxEnd; x++) {
            for (var y = byStart; y <= byEnd; y++) {
                for (var z = bzStart; z <= bzEnd; z++) {
                    var dx = x + 0.5 - px;
                    var dy = y + 0.5 - py;
                    var dz = z + 0.5 - pz;
                    if (dx*dx + dy*dy + dz*dz <= 9.0) { // Yarıçapı 3.0 olan küre
                        var blockState = world.getBlock(x, y, z);
                        var blockId = blockState.getBlockId();
                        var hasTile = (world.getTileEntity(x, y, z) !== null);
                        
                        if (blockId !== "minecraft:air" && blockId !== "minecraft:bedrock" && blockId !== "minecraft:barrier" && !hasTile) {
                            var meta = blockState.getMeta();
                            blockDestroyedThisTick = true;
                            
                            // 1. Bloğu geçici olarak havaya uçur (Air yap)
                            world.setBlock(airState, x, y, z);
                            
                            // 2. Fırlayan blok efekti (Falling Block) oluştur ve fırlat
                            var falling = world.summonFallingBlock(x + 0.5, y + 0.5, z + 0.5, blockId, meta);
                            if (falling) {
                                var fdist = Math.sqrt(dx*dx + dy*dy + dz*dz);
                                if (fdist > 0.01) {
                                    var flingForce = 0.5 + Math.random() * 0.5;
                                    falling.addMotion(
                                        (dx / fdist) * flingForce + (Math.random() - 0.5) * 0.2,
                                        (dy / fdist) * flingForce + 0.3 + Math.random() * 0.3,
                                        (dz / fdist) * flingForce + (Math.random() - 0.5) * 0.2
                                    );
                                }
                                // Yere düşüp bloğa dönüşmesini önlemek için 25 tick sonra sil
                                (function(fb) {
                                    ctx.scheduleScript(25, function(c) {
                                        fb.remove();
                                    });
                                })(falling);
                            }
                            
                            // 3. Bloğu 80 tick (4 saniye) sonra sihirli bir şekilde geri yükle
                            (function(rx, ry, rz, rs) {
                                ctx.scheduleScript(80, function(c) {
                                    if (c.getWorld().getBlock(rx, ry, rz).getBlockId() === "minecraft:air") {
                                        c.getWorld().setBlock(rs, rx, ry, rz);
                                        // Geri yükleme partikülü
                                        var pType = mappet.getParticleType("portal");
                                        if (pType) {
                                            c.getWorld().spawnParticles(pType, true, rx + 0.5, ry + 0.5, rz + 0.5, 3, 0.2, 0.2, 0.2, 0.02);
                                        }
                                    }
                                });
                            })(x, y, z, blockState);
                        }
                    }
                }
            }
        }

        if (blockDestroyedThisTick) {
            world.playSound("minecraft:entity.generic.explode", px, py, pz, 0.6, 0.55);
            world.playSound("minecraft:block.stone.break", px, py, pz, 1.2, 0.6);
        }

        // === ALAN TARAMASI: KÜRE FORMU + VAKUM + ÖLDÜR ===
        var entities = world.getEntities(px, py, pz, killRadius);
        for (var i = 0; i < entities.size(); i++) {
            var e = entities.get(i);
            if (e.isSame(player)) continue; // Güvenli kendi-isSame karşılaştırması (çökmeyi & oyuncu çekmesini önler)

            var ePos = e.getPosition();
            var dx   = px - ePos.x;
            var dy   = py - (ePos.y + e.getHeight() * 0.5);
            var dz   = pz - ePos.z;
            var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

            if (dist > 0.01) {
                var pullForce = 2.0 * (1 - dist / killRadius);
                e.addMotion(
                    (dx / dist) * pullForce,
                    (dy / dist) * pullForce + 0.15,
                    (dz / dist) * pullForce
                );
                e.setFallDistance(0);

                // Her kurban için patlama kıvılcımı
                spawnFx("largeexplode", ePos.x, ePos.y + 1, ePos.z, 1, 0.0, 0.0, 0.0, 0.1);

                if (dist <= coreRadius) {
                    e.kill();
                } else {
                    e.damage(50);
                }
            }
        }

        // === İLERLEME UĞULTUSU (lokal) ===
        if (pt % 2 === 0) {
            world.playSound("minecraft:entity.wither.shoot", px, py, pz, VOL_AMB * 2, 0.4);
        }

        pt++;
        ctx.scheduleScript(1, purpleLoop);
    }

    // =================================================================
    // AŞAMA 3: IMPLOSION - küre kendi içine çöker, hiçliğe karışır
    // =================================================================
    var impStep = 0;
    function implosionLoop(ctx) {
        if (impStep >= implosionTicks) {
            // === FİNAL: BÜYÜ KAPANIŞ (büyük patlama YOK, sadece sessiz vakum) ===
            world.playSound("minecraft:entity.enderman.teleport",   px, py, pz, VOL_IMPACT, 0.1);
            world.playSound("minecraft:entity.elder_guardian.curse",px, py, pz, VOL_IMPACT, 0.5);
            world.playSound("minecraft:entity.enderdragon.ambient",        px, py, pz, VOL_IMPACT, 0.3);

            spawnFx("hugeexplosion", px, py, pz, 10, 0.0, 0.0, 0.0, 0.1);
            spawnFx("largesmoke",    px, py, pz, 250, 3.0, 3.0, 3.0, 0.1);
            spawnFx("smoke",        px, py, pz, 120, 2.0, 2.0, 2.0, 0.1);
            spawnFx("largeexplode",  px, py, pz, 5, 1.0, 1.0, 1.0, 0.0);
            spawnFx("endRod",        px, py, pz, 100, 1.0, 1.0, 1.0, 0.8);
            return;
        }

        // Daralan halka (küre içeri çöker)
        var collapse = 1 - (impStep / implosionTicks);
        var ringR    = 5.0 * collapse;

        // Küre boyutu visual scaling representation
        world.displayMorph(purpleMorph, 2, px, py, pz, impStep * 70, impStep * 50, 96, null);

        // Halka noktaları gittikçe merkeze yaklaşır
        for (var ip = 0; ip < 12; ip++) {
            var ipa = (ip / 12) * Math.PI * 2 + impStep * 0.6;
            var ica = Math.cos(ipa), isa = Math.sin(ipa);
            var ipx = px + (rightX * ica + upX * isa) * ringR;
            var ipy = py + (upY * isa) * ringR;
            var ipz = pz + (rightZ * ica + upZ * isa) * ringR;
            spawnFx("dragonbreath", ipx, ipy, ipz, 8, 0.1, 0.1, 0.1, 0.02);
            spawnFx("portal",       ipx, ipy, ipz, 6, 0.2, 0.2, 0.2, 0.3);
            spawnFx("endRod",       ipx, ipy, ipz, 1, 0.0, 0.0, 0.0, 0.0);
        }

        // Merkezde yoğunlaşma
        spawnFx("dragonbreath", px, py, pz, 30, 0.5, 0.5, 0.5, 0.02);
        spawnFx("witchMagic",   px, py, pz, 15, 0.3, 0.3, 0.3, 0.05);

        // Çöküş uğultusu (her tickte pitch düşer)
        world.playSound("minecraft:block.beacon.deactivate", px, py, pz, VOL_AMB, 0.4 + impStep * 0.05);

        impStep++;
        ctx.scheduleScript(1, implosionLoop);
    }

    // ---------- BAŞLA -----------------------------------------------
    c.scheduleScript(1, chargeLoop);
}

// ---------- Gojo Orijinal Ses Paketi İndirici & Kurucu -----------
function checkAndInstallVoicePack(player, server) {
    try {
        var mcDir = java.lang.System.getProperty("user.dir");
        var packDir = new java.io.File(mcDir, "resourcepacks/GojoSoundPack");
        var soundsDir = new java.io.File(packDir, "assets/gojo/sounds");
        
        // Ses dosyaları zaten varsa işlemi atla
        var murasakiFile = new java.io.File(soundsDir, "murasaki.ogg");
        
        if (murasakiFile.exists()) {
            return;
        }
        
        
        // sounds.json yaz
        var jsonFile = new java.io.File(packDir, "assets/gojo/sounds.json");
        var jsonStream = new java.io.FileOutputStream(jsonFile);
        var jsonContent = '{\n' +
        jsonStream.write(new java.lang.String(jsonContent).getBytes("UTF-8"));
        jsonStream.close();
        
        // İndirme işlemini thread ile yap ki oyun donmasın (Rhino Threading)
        new java.lang.Thread(new java.lang.Runnable({
            run: function() {
                var oggUrls = {
                };
                
                var success = true;
                for (var filename in oggUrls) {
                    var dest = new java.io.File(soundsDir, filename);
                    var downloaded = downloadFile(oggUrls[filename], dest.getAbsolutePath());
                    if (!downloaded) success = false;
                }
                
                if (success) {
                } else {
                }
            }
        })).start();
        
    } catch (err) {
    }
}

function downloadFile(urlStr, destPath) {
    try {
        var url = new java.net.URL(urlStr);
        var conn = url.openConnection();
        conn.setRequestProperty("User-Agent", "Mozilla/5.0");
        var input = conn.getInputStream();
        var out = new java.io.FileOutputStream(destPath);
        var buffer = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, 4096);
        var read;
        while ((read = input.read(buffer)) !== -1) {
            out.write(buffer, 0, read);
        }
        out.close();
        input.close();
        return true;
    } catch (e) {
        return false;
    }
}