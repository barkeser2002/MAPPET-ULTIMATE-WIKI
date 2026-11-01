// =====================================================================
// HOLLOW PURPLE (Kyoshiki: Murasaki) — DEV TRAIL EDITION
// Tetikleyici: Right Click (Air Interaction) + Entity Interact + On Attack
// BİNA BOYUTUNDA küre, dev hasar.
// Sonda tek patlama YOK — giderken HER 20 BLOKTA BİR patlar (trail).
// Bloklar fırlar, silinir, sonra dalga dalga geri gelir.
// =====================================================================

function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world = c.getWorld();

    // ---------- Bakış vektörü + dik eksenler ----------
    var look  = player.getLook();
    var lookX = look.x, lookY = look.y, lookZ = look.z;

    var horizLen = Math.sqrt(lookX*lookX + lookZ*lookZ);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lookZ / horizLen; rightZ = -lookX / horizLen; }
    var upX =  lookY * rightZ;
    var upY =  lookZ * rightX - lookX * rightZ;
    var upZ = -lookY * rightX;

    // ---------- Oyuncu verileri ----------
    var pPos = player.getPosition();
    var eyeH = player.getEyeHeight();
    var cx = pPos.x + lookX * 3;
    var cy = pPos.y + eyeH + lookY * 3;
    var cz = pPos.z + lookZ * 3;

    // ---------- Ayarlar (HEPSİ BÜYÜTÜLDÜ) ----------
    var CHARGE_TICKS   = 45;
    var MAX_DIST       = 140;    // ÇOK uzun menzil (abartı)
    var FLIGHT_SPEED   = 3.0;    // daha hızlı ilerler
    var EXPLODE_EVERY  = 20;     // her 20 blokta bir patlama
    var ORB_RADIUS     = 6.0;    // KOCAMAN küre
    var KILL_RADIUS    = 18.0;   // sürekli AOE
    var CORE_RADIUS    = 11.0;   // anında ölüm bölgesi
    var TUNNEL_RADIUS  = 4.0;    // sürekli tünel yarıçapı
    var CRATER_RADIUS  = 9;      // patlama krateri yarıçapı
    var BLAST_AOE      = 26.0;   // patlama anında öldürme yarıçapı
    var DAMAGE_OUTER   = 500;    // dış bölge hasarı
    var VOL_BIG = 6.0;
    var VOL_AMB = 2.0;

    // ---------- Morph'lar ----------
    var morphBlue    = mappet.createMorph('{Name:"block",Block:"minecraft:lapis_block"}');
    var morphRed     = mappet.createMorph('{Name:"block",Block:"minecraft:redstone_block"}');
    var morphPurple  = mappet.createMorph('{Name:"block",Block:"minecraft:purpur_block"}');
    var morphCore    = mappet.createMorph('{Name:"block",Block:"minecraft:obsidian"}');
    var morphRing    = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');
    var morphDiamond = mappet.createMorph('{Name:"block",Block:"minecraft:diamond_block"}');
    var morphGlow    = mappet.createMorph('{Name:"block",Block:"minecraft:glowstone"}');
    var morphMagma   = mappet.createMorph('{Name:"block",Block:"minecraft:magma"}');
    var morphGravel  = mappet.createMorph('{Name:"block",Block:"minecraft:gravel"}');
    var morphCobble  = mappet.createMorph('{Name:"block",Block:"minecraft:cobblestone"}');
    var airState     = mappet.createBlockState("minecraft:air", 0);

    var debrisMorphs = [morphGravel, morphCobble, morphMagma, morphRing, morphCore, morphGlow];

    // ---------- Yardımcı: partikül ----------
    function spawnFx(name, x, y, z, n, dx, dy, dz, spd) {
        try {
            var ty = mappet.getParticleType(name);
            if (ty) world.spawnParticles(ty, true, x, y, z, n, dx, dy, dz, spd);
        } catch (e) {}
    }

    // ---------- Yardımcı: BLOKLARDAN DEV KÜRE (kabuk) ----------
    // Enlem-boylam ızgarasıyla içi boş küre çizer; spin ile döner.
    function drawSphere(ox, oy, oz, radius, morph, exp, spin, blockYaw, blockPitch) {
        var bands = 5;
        for (var b = 1; b < bands; b++) {
            var latA = (b / bands) * Math.PI;
            var yy = Math.cos(latA) * radius;
            var rr = Math.sin(latA) * radius;
            var pts = Math.max(4, Math.round(rr * 2.5));
            for (var p = 0; p < pts; p++) {
                var lonA = (p / pts) * Math.PI * 2 + spin;
                world.displayMorph(morph, exp,
                    ox + Math.cos(lonA) * rr, oy + yy, oz + Math.sin(lonA) * rr,
                    blockYaw, blockPitch, 96, null);
            }
        }
        // kutuplar
        world.displayMorph(morph, exp, ox, oy + radius, oz, blockYaw, blockPitch, 96, null);
        world.displayMorph(morph, exp, ox, oy - radius, oz, blockYaw, blockPitch, 96, null);
    }

    // ---------- Yardımcı: look'a dik blok halkası ----------
    function ringMorphs(ox, oy, oz, radius, morph, exp, phase, pts) {
        if (!pts) pts = 14;
        for (var i = 0; i < pts; i++) {
            var a  = (i / pts) * Math.PI * 2 + phase;
            var ca = Math.cos(a), sa = Math.sin(a);
            world.displayMorph(morph, exp,
                ox + (rightX * ca + upX * sa) * radius,
                oy + (upY * sa) * radius,
                oz + (rightZ * ca + upZ * sa) * radius,
                a * 57.3, 0, 96, null);
        }
    }

    // ---------- Yardımcı: tek blok enkaz uçuşu ----------
    function launchBlockMorph(ctx, morph, sx, sy, sz, vx, vy, vz, life) {
        if (!life) life = 14;
        for (var step = 0; step <= life; step += 2) {
            (function(tt) {
                ctx.scheduleScript(tt, function(c2) {
                    c2.getWorld().displayMorph(morph, 3,
                        sx + vx * tt,
                        sy + vy * tt - 0.045 * tt * tt,
                        sz + vz * tt,
                        tt * 24, tt * 16, 80, null);
                });
            })(step);
        }
    }

    // ---------- Yardımcı: küresel enkaz patlaması ----------
    function blastDebris(ctx, ox, oy, oz, count, power, life) {
        for (var d = 0; d < count; d++) {
            var theta = Math.random() * Math.PI * 2;
            var phi   = Math.acos(2 * Math.random() - 1);
            var spd   = power * (0.4 + Math.random() * 0.6);
            launchBlockMorph(ctx, debrisMorphs[d % debrisMorphs.length], ox, oy, oz,
                Math.sin(phi) * Math.cos(theta) * spd,
                Math.abs(Math.cos(phi)) * spd * 0.7 + 0.3,
                Math.sin(phi) * Math.sin(theta) * spd, life);
        }
    }

    // ---------- Yardımcı: genişleyen şok dalgası ----------
    function shockwaveRing(ctx, ox, oy, oz, morph, maxR, ticks) {
        for (var st = 0; st < ticks; st++) {
            (function(stt) {
                ctx.scheduleScript(stt, function(c2) {
                    var r  = (stt / ticks) * maxR;
                    var w2 = c2.getWorld();
                    var pts = 22;
                    for (var i = 0; i < pts; i++) {
                        var a  = (i / pts) * Math.PI * 2;
                        var ca = Math.cos(a), sa = Math.sin(a);
                        w2.displayMorph(morph, 2,
                            ox + (rightX * ca + upX * sa) * r,
                            oy + (upY * sa) * r,
                            oz + (rightZ * ca + upZ * sa) * r,
                            a * 57.3, 0, 80, null);
                    }
                });
            })(st);
        }
    }

    // ---------- Blok kayıt + geri yükleme ----------
    var savedBlocks = [];
    var savedMap    = {};

    // Belirli bir küre içindeki blokları yık + kaydet
    function destroySphere(ox, oy, oz, radius) {
        var r2   = radius * radius;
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
                                var bs  = world.getBlock(bxi, byi, bzi);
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
        var w2  = ctx.getWorld();
        var end = Math.min(startIdx + 250, savedBlocks.length);
        var pType = mappet.getParticleType("portal");
        for (var ri = startIdx; ri < end; ri++) {
            var rb = savedBlocks[ri];
            try {
                if (w2.getBlock(rb.x, rb.y, rb.z).getBlockId() === "minecraft:air") {
                    w2.setBlock(rb.s, rb.x, rb.y, rb.z);
                    if (pType && (ri % 2 === 0))
                        w2.spawnParticles(pType, true, rb.x+0.5, rb.y+0.5, rb.z+0.5, 2, 0.25, 0.25, 0.25, 0.03);
                }
            } catch (e) {}
        }
        if (end < savedBlocks.length) {
            ctx.scheduleScript(2, function(c3) { restoreBatch(c3, end); });
        } else {
            ctx.getWorld().playSound("minecraft:block.beacon.activate", cx, cy, cz, VOL_AMB, 1.4);
        }
    }

    // ---------- DEV TRAIL PATLAMASI (her 20 blokta) ----------
    function trailExplosion(ctx, ex, ey, ez) {
        // Sesler
        world.playSound("minecraft:entity.lightning.thunder",            ex, ey, ez, VOL_BIG, 0.5);
        world.playSound("minecraft:entity.generic.explode",              ex, ey, ez, VOL_BIG, 0.35);
        world.playSound("minecraft:entity.enderdragon_fireball.explode", ex, ey, ez, VOL_BIG, 0.5);
        world.playSound("gojo:hollow_purple",           ex, ey, ez, 5.0, 1.0);
        world.playSound("jujutsucraft:gokujo_murasaki", ex, ey, ez, 5.0, 1.0);

        // Devasa görsel
        drawSphere(ex, ey, ez, 9.0, morphGlow, 6, 0, 0, 0);
        blastDebris(ctx, ex, ey, ez, 110, 2.4, 24);
        shockwaveRing(ctx, ex, ey, ez, morphRing,    20.0, 14);
        shockwaveRing(ctx, ex, ey, ez, morphPurple,  28.0, 18);
        shockwaveRing(ctx, ex, ey, ez, morphDiamond, 14.0, 10);

        // Devasa partikül
        spawnFx("hugeexplosion", ex, ey, ez,  28, 1.5, 1.5, 1.5, 0.1);
        spawnFx("largeexplode",  ex, ey, ez,  55, 5.0, 5.0, 5.0, 0.0);
        spawnFx("largesmoke",    ex, ey, ez, 500, 7.0, 7.0, 7.0, 0.08);
        spawnFx("dragonbreath",  ex, ey, ez, 450, 7.0, 7.0, 7.0, 0.06);
        spawnFx("endRod",        ex, ey, ez, 280, 3.5, 3.5, 3.5, 0.8);
        spawnFx("flame",         ex, ey, ez, 120, 3.0, 3.0, 3.0, 0.1);

        // Dev krater yıkımı
        destroySphere(ex, ey, ez, CRATER_RADIUS);

        // Patlama anında geniş öldürme
        var ents = world.getEntities(ex, ey, ez, BLAST_AOE);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            if (e.isSame(player)) continue;
            var eP = e.getPosition();
            var d  = Math.sqrt((ex-eP.x)*(ex-eP.x) + (ey-eP.y)*(ey-eP.y) + (ez-eP.z)*(ez-eP.z));
            if (d <= BLAST_AOE) {
                e.setFallDistance(0);
                e.kill();
            }
        }
    }

    // ---------- Hedef çekme ----------
    var target    = c.getObject();
    var hasTarget = (target && target.isLivingBase && target.isLivingBase() && !target.isSame(player));
    if (hasTarget) {
        target.setPosition(pPos.x + lookX * 6, pPos.y + eyeH + lookY * 6 - 0.5, pPos.z + lookZ * 6);
        try {
            var slow = mappet.getPotion("slowness");
            var weak = mappet.getPotion("weakness");
            if (slow) target.applyPotion(slow, 80, 10, false);
            if (weak) target.applyPotion(weak, 80, 10, false);
        } catch (e) {}
    }

    // ---------- Başlık ----------
    player.sendTitleDurations(2, 30, 10);
    player.sendTitle("§5§lH O L L O W");

    // =================================================================
    // AŞAMA 1 — ŞARJ: Dev mavi & kırmızı sarmallar birleşir
    // =================================================================
    var t = 0;
    function chargeLoop(ctx) {

        if (t === 0) {
            world.playSound("minecraft:entity.elder_guardian.curse", cx, cy, cz, VOL_AMB, 0.5);
            world.playSound("minecraft:block.portal.trigger",        cx, cy, cz, VOL_AMB, 0.7);
            world.playSound("gojo:ao",         cx, cy, cz, 4.0, 1.0);
            world.playSound("gojo:aka",        cx, cy, cz, 4.0, 1.0);
            world.playSound("jujutsucraft:ao", cx, cy, cz, 4.0, 1.0);
        }

        // ---------------- ATEŞLEME ----------------
        if (t >= CHARGE_TICKS) {
            player.sendTitleDurations(0, 25, 15);
            player.sendTitle("§5§lH O L L O W");
            player.sendSubtitle("§d§lP U R P L E");

            world.playSound("minecraft:entity.lightning.thunder",            cx, cy, cz, VOL_BIG, 0.7);
            world.playSound("minecraft:entity.wither.spawn",                 cx, cy, cz, VOL_BIG, 0.5);
            world.playSound("minecraft:entity.enderdragon_fireball.explode", cx, cy, cz, VOL_BIG, 0.6);
            world.playSound("gojo:hollow_purple",           cx, cy, cz, 5.0, 1.0);
            world.playSound("jujutsucraft:gokujo_murasaki", cx, cy, cz, 5.0, 1.0);

            drawSphere(cx, cy, cz, 5.0, morphGlow, 6, 0, 0, 0);
            blastDebris(ctx, cx, cy, cz, 40, 1.2, 16);
            shockwaveRing(ctx, cx, cy, cz, morphRing,   12.0, 10);
            shockwaveRing(ctx, cx, cy, cz, morphPurple, 16.0, 14);

            spawnFx("hugeexplosion", cx, cy, cz,  12, 0.0, 0.0, 0.0, 0.1);
            spawnFx("largeexplode",  cx, cy, cz,  20, 2.0, 2.0, 2.0, 0.0);
            spawnFx("endRod",        cx, cy, cz, 150, 3.0, 3.0, 3.0, 0.6);
            spawnFx("dragonbreath",  cx, cy, cz, 200, 3.5, 3.5, 3.5, 0.06);

            ctx.scheduleScript(1, purpleLoop);
            return;
        }

        var angle    = t * 0.5;
        var progress = t / CHARGE_TICKS;
        var radius   = 8.0 * (1.0 - progress * 0.7); // DEV sarmal

        // === MAVİ SARMAL (3 strand) ===
        for (var sb = 0; sb < 3; sb++) {
            var offB = sb * (Math.PI * 2 / 3);
            world.displayMorph(morphBlue, 3,
                cx + Math.cos(angle + offB) * radius,
                cy + Math.sin(t * 0.25 + offB) * (radius * 0.4),
                cz + Math.sin(angle + offB) * radius,
                angle * 57.3, 0, 96, null);
            spawnFx("portal", cx + Math.cos(angle + offB) * radius, cy, cz + Math.sin(angle + offB) * radius, 4, 0.1, 0.1, 0.1, 0.02);
        }

        // === KIRMIZI SARMAL (3 strand, zıt) ===
        for (var sr = 0; sr < 3; sr++) {
            var offR = sr * (Math.PI * 2 / 3) + Math.PI / 3;
            world.displayMorph(morphRed, 3,
                cx + Math.cos(angle + offR) * radius,
                cy - Math.sin(t * 0.25 + offR) * (radius * 0.4),
                cz + Math.sin(angle + offR) * radius,
                angle * 57.3, 0, 96, null);
            spawnFx("reddust", cx + Math.cos(angle + offR) * radius, cy, cz + Math.sin(angle + offR) * radius, 6, 0.1, 0.1, 0.1, 0.0);
        }

        // === DEV GRAVITY WELL HALKASI ===
        var gRad = 9.0 - progress * 4.5;
        for (var g = 0; g < 12; g++) {
            var ga = (g / 12.0) * Math.PI * 2 + t * 0.18;
            world.displayMorph(morphRing, 2,
                cx + (rightX * Math.cos(ga) + upX * Math.sin(ga)) * gRad,
                cy + (upY * Math.sin(ga)) * gRad,
                cz + (rightZ * Math.cos(ga) + upZ * Math.sin(ga)) * gRad,
                ga * 57.3, 0, 80, null);
        }

        // === HEDEF GRAVITY WELL ===
        if (hasTarget && target.isLivingBase()) {
            var tPos = target.getPosition();
            var tdx = cx - tPos.x, tdy = cy - (tPos.y + 0.9), tdz = cz - tPos.z;
            var tDist = Math.sqrt(tdx*tdx + tdy*tdy + tdz*tdz);
            if (tDist > 0.1) target.addMotion(tdx * 0.22, tdy * 0.22 + 0.08, tdz * 0.22);
            target.setFallDistance(0);
            spawnFx("witchMagic", tPos.x, tPos.y + 1, tPos.z, 10, 0.3, 0.3, 0.3, 0.03);
        }

        // === BÜYÜYEN ÇEKİRDEK KÜRE (son %40) ===
        if (t > CHARGE_TICKS * 0.6) {
            var coreR = 1.0 + (progress - 0.6) * 7.0;
            drawSphere(cx, cy, cz, coreR, morphGlow, 2, t * 0.3, t * 30, t * 20);
            spawnFx("dragonbreath", cx, cy, cz, 30, 0.4, 0.4, 0.4, 0.02);
        }

        // === ÇATIRTMA ===
        if (t > CHARGE_TICKS * 0.5 && t % 3 === 0) {
            for (var lc = 0; lc < 5; lc++) {
                var la = Math.random() * Math.PI * 2;
                var ld = 1.5 + Math.random() * 3.0;
                spawnFx("fireworksSpark",
                    cx + Math.cos(la) * ld, cy + (Math.random() - 0.5) * 3.5, cz + Math.sin(la) * ld,
                    6, 0.05, 0.05, 0.05, 0.15);
            }
            world.playSound("minecraft:entity.firework.blast", cx, cy, cz, 1.2, 2.0);
        }

        // === AMBIENT ===
        if (t % 8 === 0) {
            var pitch = 0.5 + progress * 1.5;
            world.playSound("minecraft:block.portal.ambient", cx, cy, cz, VOL_AMB, pitch);
            player.playStaticSound("minecraft:block.beacon.ambient", 0.8, pitch);
        }

        t++;
        ctx.scheduleScript(1, chargeLoop);
    }

    // =================================================================
    // AŞAMA 2 — DEV MOR KÜRE: ilerler, deler, HER 20 BLOKTA PATLAR
    // =================================================================
    var pt  = 0;
    var px  = cx, py  = cy, pz  = cz;
    var lpx = cx, lpy = cy, lpz = cz;
    var nextExplodeDist = EXPLODE_EVERY;

    function purpleLoop(ctx) {
        lpx = px; lpy = py; lpz = pz;
        px += lookX * FLIGHT_SPEED;
        py += lookY * FLIGHT_SPEED;
        pz += lookZ * FLIGHT_SPEED;
        var dist = pt * FLIGHT_SPEED;

        // === BİNA BOYUTU ÇOK KATMANLI KÜRE ===
        drawSphere(px, py, pz, ORB_RADIUS,       morphPurple, 3,  pt * 0.25,  pt * 30,  pt * 20); // dış mor kabuk
        drawSphere(px, py, pz, ORB_RADIUS * 0.6, morphCore,   3, -pt * 0.3,  -pt * 25,  pt * 15); // orta obsidyen
        drawSphere(px, py, pz, ORB_RADIUS * 0.3, morphGlow,   2,  pt * 0.5,   pt * 70, -pt * 45); // parlak çekirdek

        // === DÖNEN DIŞ HALKALAR ===
        ringMorphs(px, py, pz, ORB_RADIUS + 1.5, morphRing,   3, pt * 0.28, 18);
        ringMorphs(px, py, pz, ORB_RADIUS + 3.0, morphDiamond, 2, -pt * 0.2, 14);

        // === İZ (trail) ===
        for (var tr = 1; tr <= 6; tr++) {
            var f = tr / 6.0;
            var trx = lpx + (px - lpx) * f;
            var tryy = lpy + (py - lpy) * f;
            var trz = lpz + (pz - lpz) * f;
            spawnFx("portal",       trx, tryy, trz, 35, 1.5, 1.5, 1.5, 0.4);
            spawnFx("dragonbreath", trx, tryy, trz, 30, 1.2, 1.2, 1.2, 0.05);
        }

        // === PARTİKÜL TAŞMASI ===
        spawnFx("dragonbreath", px, py, pz, 160, 3.0, 3.0, 3.0, 0.05);
        spawnFx("witchMagic",   px, py, pz,  90, 4.0, 4.0, 4.0, 0.08);
        spawnFx("portal",       px, py, pz, 110, 2.5, 2.5, 2.5, 0.4);
        spawnFx("largesmoke",   px, py, pz,  45, 2.5, 2.5, 2.5, 0.04);

        // === SÜREKLİ TÜNEL YIKIMI (deler) ===
        destroySphere(px, py, pz, TUNNEL_RADIUS);
        spawnFx("smoke", px, py, pz, 40, 2.0, 2.0, 2.0, 0.03);

        // === SÜREKLİ AOE: VAKUM + ÖLDÜR ===
        var ents = world.getEntities(px, py, pz, KILL_RADIUS);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(player)) continue;
            var ePos = e.getPosition();
            var edx = px - ePos.x, edy = py - (ePos.y + 0.9), edz = pz - ePos.z;
            var eDist = Math.sqrt(edx*edx + edy*edy + edz*edz);
            if (eDist > 0.01) {
                var pull = 2.5 * (1.0 - eDist / KILL_RADIUS);
                e.addMotion((edx/eDist)*pull, (edy/eDist)*pull + 0.1, (edz/eDist)*pull);
                e.setFallDistance(0);
                spawnFx("largeexplode", ePos.x, ePos.y + 1, ePos.z, 1, 0, 0, 0, 0.1);
                if (eDist <= CORE_RADIUS) e.kill();
                else e.damage(DAMAGE_OUTER);
            }
        }

        // === HER 20 BLOKTA BİR DEV PATLAMA ===
        if (dist >= nextExplodeDist) {
            trailExplosion(ctx, px, py, pz);
            nextExplodeDist += EXPLODE_EVERY;
        }

        // === İLERLEME SESİ ===
        if (pt % 2 === 0) world.playSound("minecraft:entity.wither.shoot", px, py, pz, VOL_AMB * 1.5, 0.4);

        // === SON: trail bitti → fade + iyileşme ===
        if (dist >= MAX_DIST) {
            // Hafif sönümlenme
            world.playSound("minecraft:entity.enderman.teleport", px, py, pz, VOL_BIG, 0.1);
            spawnFx("largesmoke", px, py, pz, 200, 4.0, 4.0, 4.0, 0.08);
            spawnFx("endRod",     px, py, pz, 100, 2.0, 2.0, 2.0, 0.7);
            // 80 tick (4 sn) sonra dalga dalga geri yükle
            ctx.scheduleScript(80, function(c2) { restoreBatch(c2, 0); });
            return;
        }

        pt++;
        ctx.scheduleScript(1, purpleLoop);
    }

    // ---------- BAŞLAT ----------
    c.scheduleScript(1, chargeLoop);
} 