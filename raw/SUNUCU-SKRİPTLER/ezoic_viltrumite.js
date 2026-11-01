// =====================================================================
//  EZOIC VILTRUMITE — Invincible Güç Sistemi (Mappet 1.12.2)
// =====================================================================
//  6 yetenek, tek script, ayrı entry function'lar:
//
//   1) antiknockback  — Toggle: knockback yeme, sabit dur
//   2) punch          — Sağ tık: bakış yönünde yumruk, entity uçar + krater
//   3) thunderclap    — Bakış yönünde sweep saldırısı, 10 blok, blok kır
//   4) headbutt       — Roket gibi fırla, çarpınca patlama
//   5) rage           — 15sn buff: strength + speed + resistance + aura
//   6) seismicstomp   — Havadan yere vur, şok dalgası
//
//  Sadece "Ezoic" kullanabilir.
// =====================================================================

var EZOIC_NAME      = "Ezoic";
var RESTORE_TICKS   = 60;
var FB_LIFETIME     = 14;

var CD = {
    punch: 500,
    clap:  4000,
    headbutt: 6000,
    rage: 30000,
    stomp: 5000,
    speedblitz: 12000
};

// =====================================================================
//  Entry noktaları
// =====================================================================
function antiknockback(c) { toggleAntiKB(c); }
function thunderclap(c)   { doThunderclap(c); }
function headbutt(c)      { doHeadbutt(c); }
function rage(c)          { doRage(c); }
function seismicstomp(c)  { doStomp(c); }
function punch(c)         { doPunch(c); }
function speedblitz(c)    { doSpeedBlitz(c); }
function main(c)          { doPunch(c); }

// =====================================================================
//  Yardımcılar
// =====================================================================
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    try {
        var t = mappet.getParticleType(name);
        if (t) world.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
    } catch (e) {}
}

function isEzoic(entity) {
    try { return entity.getName() === EZOIC_NAME; } catch (e) { return false; }
}

function nowMs() { return Date.now(); }

function onCooldown(p, key) {
    return false;
}
function setCooldown(p, key) {
}

function onlyEzoic(p) {
    if (!p) return true;
    if (p.getName() !== EZOIC_NAME) {
        p.send("§c§lSadece " + EZOIC_NAME + " kullanabilir!");
        return true;
    }
    return false;
}

// --- Blok yıkım sistemi ---
function scheduleRestore(ctx, x, y, z, blockState) {
    ctx.scheduleScript(RESTORE_TICKS, function(cc) {
        try {
            var w = cc.getWorld();
            var cur = w.getBlock(x, y, z);
            if (cur && cur.getBlockId() === "minecraft:air") {
                w.setBlock(blockState, x, y, z);
                spawnFx(w, "happyVillager", x + 0.5, y + 0.5, z + 0.5, 3, 0.2, 0.2, 0.2, 0.02);
                w.playSound("minecraft:block.stone.place", x + 0.5, y + 0.5, z + 0.5, 0.3, 1.4);
            }
        } catch (e) {}
    });
}

function spawnSafeFB(ctx, x, y, z, blockId, meta, vx, vy, vz) {
    try {
        var w = ctx.getWorld();
        var nbt = mappet.createCompound(
            '{Block:"' + blockId + '",Data:' + meta +
            ',Time:1,DropItem:0b,HurtEntities:0b,NoGravity:1b}'
        );
        var fb = w.spawnEntity("minecraft:falling_block", x, y, z, nbt);
        if (!fb) return;
        fb.addMotion(vx, vy, vz);
        (function(e) {
            ctx.scheduleScript(FB_LIFETIME, function() { try { e.remove(); } catch(ex){} });
        })(fb);
    } catch (e) {}
}

function destroyCrater(ctx, cx, cy, cz, radius) {
    var w = ctx.getWorld();
    var airState = mappet.createBlockState("minecraft:air", 0);
    var r2 = radius * radius;
    var scan = Math.ceil(radius);
    for (var bx = -scan; bx <= scan; bx++) {
        for (var by = -scan; by <= scan; by++) {
            for (var bz = -scan; bz <= scan; bz++) {
                var d2 = bx*bx + by*by + bz*bz;
                if (d2 > r2) continue;
                var xi = Math.floor(cx) + bx, yi = Math.floor(cy) + by, zi = Math.floor(cz) + bz;
                try {
                    var bs = w.getBlock(xi, yi, zi);
                    if (!bs) continue;
                    var bid = bs.getBlockId();
                    if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") continue;
                    if (w.getTileEntity(xi, yi, zi) !== null) continue;
                    w.setBlock(airState, xi, yi, zi);
                    if (Math.random() < 0.30) {
                        var dist = Math.sqrt(d2); if (dist < 0.01) dist = 0.01;
                        var force = 0.4 + Math.random() * 0.4;
                        spawnSafeFB(ctx, xi+0.5, yi+0.5, zi+0.5, bid, bs.getMeta(),
                            (bx/dist)*force, 0.3+Math.random()*0.35, (bz/dist)*force);
                    }
                    scheduleRestore(ctx, xi, yi, zi, bs);
                } catch (e) {}
            }
        }
    }
}

// Tek blok kır + geri yükle
function breakAndRestore(ctx, x, y, z) {
    var w = ctx.getWorld();
    try {
        var bs = w.getBlock(x, y, z);
        if (!bs) return;
        var bid = bs.getBlockId();
        if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") return;
        if (w.getTileEntity(x, y, z) !== null) return;
        w.setBlock(mappet.createBlockState("minecraft:air", 0), x, y, z);
        scheduleRestore(ctx, x, y, z, bs);
    } catch (e) {}
}

// =====================================================================
//  1) ANTI-KNOCKBACK — Toggle (agresif versiyon)
//     HP düşüşü algılar → 5 tick boyunca tüm motion'u sıfırlar
// =====================================================================
function toggleAntiKB(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    var st = p.getStates();

    if (st.getNumber("viltrum_antikb") === 1) {
        st.setNumber("viltrum_antikb", 0);
        var pos = p.getPosition();
        c.getWorld().playSound("minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 2.0, 1.0);
        p.sendTitleDurations(0, 20, 5);
        p.sendTitle("§c§lANTI-KB KAPANDI");
        spawnFx(c.getWorld(), "largesmoke", pos.x, pos.y + 1, pos.z, 10, 0.8, 0.8, 0.8, 0.03);
        return;
    }

    st.setNumber("viltrum_antikb", 1);
    var w = c.getWorld();
    var pos = p.getPosition();
    w.playSound("minecraft:block.anvil.land", pos.x, pos.y, pos.z, 2.0, 0.5);
    w.playSound("minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.8, 1.5);
    p.sendTitleDurations(0, 30, 8);
    p.sendTitle("§6§l⛊ ANTI-KNOCKBACK ⛊");
    p.sendSubtitle("§7Viltrumite Dayanıklılığı");
    spawnFx(w, "lava", pos.x, pos.y + 1, pos.z, 8, 0.4, 0.4, 0.4, 0);

    var lastHp = p.getHp();
    var cancelTicks = 0; // Hasar alınca kaç tick motion sıfırla

    function kbLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        if (pp.getStates().getNumber("viltrum_antikb") !== 1) return;

        var hp = pp.getHp();

        // HP düştü = hasar aldı → 5 tick motion iptal
        if (hp < lastHp) {
            cancelTicks = 5;
        }
        lastHp = hp;

        if (cancelTicks > 0) {
            try {
                pp.setMotion(0, 0, 0);
                pp.setFallDistance(0);
            } catch (e) {}

            if (cancelTicks === 5) {
                var ppos = pp.getPosition();
                spawnFx(ctx.getWorld(), "lava", ppos.x, ppos.y + 1, ppos.z, 3, 0.2, 0.2, 0.2, 0);
                ctx.getWorld().playSound("minecraft:block.anvil.land", ppos.x, ppos.y, ppos.z, 0.5, 1.8);
            }
            cancelTicks--;
        }

        ctx.scheduleScript(1, kbLoop);
    }
    c.scheduleScript(1, kbLoop);
}

// =====================================================================
//  2) VILTRUMITE PUNCH — Sağ tık: bakış yönünde yumruk
//     RayTrace ile hedef bul, devasa KB + hasar + krater
// =====================================================================
function doPunch(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "punch")) return;
    setCooldown(p, "punch");

    var w = c.getWorld();
    var look = p.getLook();
    var pos = p.getPosition();
    var eyeH = p.getEyeHeight();
    var sx = pos.x, sy = pos.y + eyeH, sz = pos.z;

    p.swingArm();

    // RayTrace — 6 blok mesafede entity veya blok ara
    var hit = null;
    var hitPos = null;
    var hitDist = 999;

    // Manuel entity tarama (5 blok menzil)
    var ents = w.getEntities(sx, sy, sz, 6);
    for (var i = 0; i < ents.size(); i++) {
        var e = ents.get(i);
        if (e.isSame(p) || isEzoic(e)) continue;
        if (!e.isLivingBase()) continue;

        var ep = e.getPosition();
        var toX = ep.x - sx, toY = (ep.y + e.getHeight() * 0.5) - sy, toZ = ep.z - sz;
        var dot = toX * look.x + toY * look.y + toZ * look.z;
        if (dot < 0.5 || dot > 6) continue;

        // Bakış çizgisine mesafe kontrolü
        var projX = sx + look.x * dot, projY = sy + look.y * dot, projZ = sz + look.z * dot;
        var offX = ep.x - projX, offY = (ep.y + e.getHeight()*0.5) - projY, offZ = ep.z - projZ;
        var offDist = Math.sqrt(offX*offX + offY*offY + offZ*offZ);

        if (offDist < 2.0 && dot < hitDist) {
            hit = e;
            hitDist = dot;
            hitPos = ep;
        }
    }

    if (hit) {
        // === ENTITY'E YUMRUK ===
        var tx = hitPos.x, ty = hitPos.y, tz = hitPos.z;

        hit.damage(25);
        hit.addMotion(look.x * 3.5, 0.9, look.z * 3.5);
        hit.setFallDistance(0);

        w.playSound("minecraft:entity.generic.explode",         tx, ty, tz, 2.5, 0.7);
        w.playSound("minecraft:entity.player.attack.knockback", tx, ty, tz, 3.0, 0.5);
        w.playSound("minecraft:entity.lightning.thunder",       tx, ty, tz, 1.5, 1.2);

        spawnFx(w, "largeexplode",   tx, ty + 1, tz, 2, 0.3, 0.3, 0.3, 0);
        spawnFx(w, "cloud",          tx, ty + 1, tz, 8, 0.4, 0.4, 0.4, 0.08);
        spawnFx(w, "fireworksSpark", tx, ty + 1, tz, 6, 0.3, 0.3, 0.3, 0.05);

        destroyCrater(c, tx, ty, tz, 2);

        // Yumruk iz çizgisi
        c.scheduleScript(1, function(c2) {
            var w2 = c2.getWorld();
            for (var k = 1; k <= 4; k++) {
                spawnFx(w2, "cloud", sx + look.x*k, sy + look.y*k - 0.3, sz + look.z*k,
                    2, 0.1, 0.1, 0.1, 0.02);
            }
        });

    } else {
        // === HAVAYA YUMRUK — sweep efekti ===
        w.playSound("minecraft:entity.player.attack.sweep", pos.x, pos.y, pos.z, 2.0, 0.7);
        for (var d = 1; d <= 5; d++) {
            var fx = sx + look.x * d;
            var fy = sy + look.y * d - 0.3;
            var fz = sz + look.z * d;
            spawnFx(w, "sweepAttack", fx, fy, fz, 1, 0, 0, 0, 0);
            spawnFx(w, "cloud", fx, fy, fz, 2, 0.1, 0.1, 0.1, 0.01);
        }
    }
}

// =====================================================================
//  3) THUNDERCLAP — Bakış yönünde sweep saldırısı
//     Sweep partikülleri gider, blokları kırar, entity iter
// =====================================================================
function doThunderclap(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "clap")) return;
    setCooldown(p, "clap");

    var w = c.getWorld();
    var look = p.getLook();
    var pos = p.getPosition();
    var eyeH = p.getEyeHeight();
    var sx = pos.x, sy = pos.y + eyeH * 0.5, sz = pos.z;

    p.swingArm();
    p.sendTitleDurations(0, 20, 8);
    p.sendTitle("§6§l💥 THUNDERCLAP 💥");

    // Alkış sesi
    w.playSound("minecraft:entity.lightning.thunder",    sx, sy, sz, 4.0, 0.5);
    w.playSound("minecraft:entity.generic.explode",      sx, sy, sz, 3.0, 0.6);
    w.playSound("minecraft:entity.firework.large_blast", sx, sy, sz, 3.0, 0.8);

    spawnFx(w, "hugeexplosion", sx, sy, sz, 1, 0, 0, 0, 0);

    // Yatay look vektörü (Y'yi düzelt)
    var lx = look.x, ly = look.y * 0.3, lz = look.z;
    var lLen = Math.sqrt(lx*lx + ly*ly + lz*lz);
    if (lLen > 0.01) { lx /= lLen; ly /= lLen; lz /= lLen; }

    // Sağ vektör (sweep genişliği için)
    var horizLen = Math.sqrt(lx*lx + lz*lz);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lz / horizLen; rightZ = -lx / horizLen; }

    var maxDist = 10;
    var sweepWidth = 2.5; // Yarım genişlik

    // Dalga ilerleyişi — her tick 2 blok
    var waveD = 0;
    var waveSpeed = 2.0;

    function sweepLoop(ctx) {
        if (waveD >= maxDist) return;
        var ww = ctx.getWorld();

        var d = waveD;
        var centerX = sx + lx * d;
        var centerY = sy + ly * d;
        var centerZ = sz + lz * d;

        // Sweep partikül çizgisi (genişlemeli)
        var width = sweepWidth * (0.5 + (d / maxDist) * 0.5);
        var pts = 5;
        for (var i = -pts; i <= pts; i++) {
            var off = (i / pts) * width;
            var px = centerX + rightX * off;
            var py = centerY;
            var pz = centerZ + rightZ * off;

            spawnFx(ww, "sweepAttack",   px, py, pz, 1, 0, 0, 0, 0);
            spawnFx(ww, "cloud",         px, py, pz, 2, 0.1, 0.05, 0.1, 0.02);
            spawnFx(ww, "fireworksSpark", px, py, pz, 1, 0.05, 0.05, 0.05, 0.01);
        }

        // Blokları kır (sweep yolundaki 3 blok genişliğinde)
        for (var bw = -2; bw <= 2; bw++) {
            for (var bh = -1; bh <= 1; bh++) {
                var bx = Math.floor(centerX + rightX * bw);
                var by = Math.floor(centerY + bh);
                var bz = Math.floor(centerZ + rightZ * bw);
                breakAndRestore(ctx, bx, by, bz);
            }
        }

        // Entity push
        var ents = ww.getEntities(centerX, centerY, centerZ, width + 1);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(p) || isEzoic(e)) continue;
            if (!e.isLivingBase()) continue;
            e.addMotion(lx * 2.5, 0.6, lz * 2.5);
            e.setFallDistance(0);
            e.damage(18);
            var ep = e.getPosition();
            spawnFx(ww, "largeexplode", ep.x, ep.y + 1, ep.z, 1, 0.2, 0.2, 0.2, 0);
        }

        // Ses
        ww.playSound("minecraft:entity.player.attack.sweep", centerX, centerY, centerZ, 2.0, 0.6 + waveD * 0.08);
        if (waveD % 2 === 0) {
            ww.playSound("minecraft:entity.blaze.shoot", centerX, centerY, centerZ, 0.8, 1.5);
        }

        waveD += waveSpeed;
        ctx.scheduleScript(1, sweepLoop);
    }
    c.scheduleScript(1, sweepLoop);
}

// =====================================================================
//  4) HEADBUTT CHARGE — Bakış yönüne roket fırlatma
//     Çarpınca dur + ezoicfly3 komutu + patlama
// =====================================================================
function doHeadbutt(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "headbutt")) return;
    setCooldown(p, "headbutt");

    var w = c.getWorld();
    var look = p.getLook();
    var pos = p.getPosition();
    var eyeH = p.getEyeHeight();

    p.sendTitleDurations(0, 20, 8);
    p.sendTitle("§6§l⚡ HEADBUTT ⚡");

    w.playSound("minecraft:entity.firework.launch",  pos.x, pos.y, pos.z, 3.0, 0.3);
    w.playSound("minecraft:entity.wither.shoot",     pos.x, pos.y, pos.z, 2.5, 0.5);
    spawnFx(w, "largeexplode", pos.x, pos.y + 1, pos.z, 2, 0.3, 0.3, 0.3, 0);

    var speed = 2.5;
    var maxDist = 40;
    var travelled = 0;
    var step = 0;
    var done = false;

    // Sabit look yönü (başladığı andaki)
    var lx = look.x, ly = look.y, lz = look.z;

    function chargeLoop(ctx) {
        if (done) return;
        var pp = ctx.getPlayer();
        if (!pp) { done = true; return; }

        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var hx = ppos.x, hy = ppos.y, hz = ppos.z;

        // Oyuncuyu ileri it
        pp.addMotion(lx * speed * 0.5, ly * speed * 0.5, lz * speed * 0.5);
        pp.setFallDistance(0);
        travelled += speed;

        // Uçuş izi
        spawnFx(ww, "cloud",          hx, hy + 1, hz, 3, 0.2, 0.2, 0.2, 0);
        spawnFx(ww, "fireworksSpark",  hx, hy + 1, hz, 2, 0.15, 0.15, 0.15, 0.03);

        if (step % 2 === 0) {
            for (var i = 0; i < 5; i++) {
                var a = (i / 5) * Math.PI * 2 + step * 0.5;
                spawnFx(ww, "endRod", hx + Math.cos(a)*0.7, hy + 1 + Math.sin(a)*0.35, hz + Math.sin(a)*0.7, 1, 0, 0, 0, 0);
            }
        }
        if (step % 4 === 0) {
            ww.playSound("minecraft:entity.blaze.shoot", hx, hy, hz, 0.5, 2.0);
        }

        // === ÇARPMA KONTROLÜ ===
        var hitSomething = false;

        // Blok kontrolü — önde 2 nokta kontrol et
        for (var chk = 1; chk <= 2; chk++) {
            var ckx = Math.floor(hx + lx * chk);
            var cky = Math.floor(hy + eyeH + ly * chk);
            var ckz = Math.floor(hz + lz * chk);
            try {
                var bs = ww.getBlock(ckx, cky, ckz);
                if (bs) {
                    var bid = bs.getBlockId();
                    if (bid !== "minecraft:air" && bid !== "minecraft:water" && bid !== "minecraft:flowing_water") {
                        hitSomething = true;
                        break;
                    }
                }
            } catch (e) {}
            // Ayak seviyesinde de kontrol
            var bsy = ww.getBlock(ckx, Math.floor(hy + ly * chk), ckz);
            if (bsy) {
                var bidy = bsy.getBlockId();
                if (bidy !== "minecraft:air" && bidy !== "minecraft:water" && bidy !== "minecraft:flowing_water") {
                    hitSomething = true;
                    break;
                }
            }
        }

        // Entity kontrolü
        if (!hitSomething) {
            var ents = ww.getEntities(hx, hy + 1, hz, 2.5);
            for (var ei = 0; ei < ents.size(); ei++) {
                var e = ents.get(ei);
                if (e.isSame(pp) || isEzoic(e)) continue;
                if (!e.isLivingBase()) continue;
                // Çarptığın entity'ye hasar + fırlat
                e.damage(35);
                e.addMotion(lx * 4, 1.0, lz * 4);
                e.setFallDistance(0);
                hitSomething = true;
                break;
            }
        }

        // Menzil sonu
        if (travelled >= maxDist) hitSomething = true;

        // === ÇARPMA → PATLAMA ===
        if (hitSomething) {
            done = true;

            // TAMAMEN DUR
            pp.setMotion(0, 0, 0);
            pp.setFallDistance(0);

            // ezoicfly3 komutu
            pp.executeCommand("mp event trigger @s ezoicfly3");

            var ex = hx, ey = hy, ez = hz;

            ww.playSound("minecraft:entity.generic.explode",    ex, ey, ez, 4.0, 0.4);
            ww.playSound("minecraft:entity.lightning.thunder",  ex, ey, ez, 3.0, 0.6);
            ww.playSound("minecraft:entity.wither.break_block", ex, ey, ez, 3.0, 0.5);

            spawnFx(ww, "hugeexplosion", ex, ey+1, ez, 2, 0.3, 0.3, 0.3, 0);
            spawnFx(ww, "largeexplode",  ex, ey+1, ez, 4, 1.2, 0.8, 1.2, 0);
            spawnFx(ww, "largesmoke",    ex, ey+1, ez, 12, 1.5, 0.8, 1.5, 0.05);
            spawnFx(ww, "cloud",         ex, ey+1, ez, 10, 2.0, 0.5, 2.0, 0.08);

            // AOE push
            var blastEnts = ww.getEntities(ex, ey+1, ez, 8);
            for (var bi = 0; bi < blastEnts.size(); bi++) {
                var be = blastEnts.get(bi);
                if (be.isSame(pp) || isEzoic(be)) continue;
                if (!be.isLivingBase()) continue;
                var bep = be.getPosition();
                var bdx = bep.x - ex, bdz = bep.z - ez;
                var bd = Math.sqrt(bdx*bdx + bdz*bdz);
                if (bd < 0.01) bd = 0.01;
                var bf = 2.5 * (1 - Math.min(bd, 8)/8) + 0.5;
                be.addMotion((bdx/bd)*bf, 0.8, (bdz/bd)*bf);
                be.setFallDistance(0);
                be.damage(20);
            }

            // Krater
            destroyCrater(ctx, ex, ey, ez, 5);

            // Şok dalgası
            var wt = 0;
            function shockLoop(sc) {
                var sr = wt * 1.5;
                if (sr >= 7) return;
                var sw = sc.getWorld();
                var spts = Math.min(14, 8 + Math.floor(sr));
                for (var si = 0; si < spts; si++) {
                    var sa = (si / spts) * Math.PI * 2;
                    spawnFx(sw, "cloud",         ex+Math.cos(sa)*sr, ey+0.2, ez+Math.sin(sa)*sr, 1, 0.05, 0.02, 0.05, 0.01);
                    spawnFx(sw, "fireworksSpark", ex+Math.cos(sa)*sr, ey+0.1, ez+Math.sin(sa)*sr, 1, 0, 0, 0, 0.02);
                }
                wt++;
                sc.scheduleScript(1, shockLoop);
            }
            ctx.scheduleScript(2, shockLoop);

            // 2 tick sonra motion'u tekrar sıfırla (rubber band önleme)
            ctx.scheduleScript(2, function(cc) {
                try {
                    var ppp = cc.getPlayer();
                    if (ppp) { ppp.setMotion(0, 0, 0); ppp.setFallDistance(0); }
                } catch(e){}
            });

            return;
        }

        step++;
        ctx.scheduleScript(1, chargeLoop);
    }
    c.scheduleScript(1, chargeLoop);
}

// =====================================================================
//  5) VILTRUMITE RAGE — 15sn buff + aura
// =====================================================================
function doRage(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "rage")) return;
    setCooldown(p, "rage");

    var w = c.getWorld();
    var pos = p.getPosition();
    var dur = 300; // 15 saniye

    // Potion'lar
    try {
        var str = mappet.getPotion("strength");
        if (str) p.applyPotion(str, dur, 3, false); // Strength IV
        var spd = mappet.getPotion("speed");
        if (spd) p.applyPotion(spd, dur, 2, false); // Speed III
        var res = mappet.getPotion("resistance");
        if (res) p.applyPotion(res, dur, 2, false); // Resistance III
        var reg = mappet.getPotion("regeneration");
        if (reg) p.applyPotion(reg, dur, 1, false); // Regen II
    } catch (e) {}

    p.sendTitleDurations(0, 40, 10);
    p.sendTitle("§4§l🔥 VILTRUMITE RAGE 🔥");
    p.sendSubtitle("§c15 saniye mutlak güç");

    w.playSound("minecraft:entity.wither.spawn",       pos.x, pos.y, pos.z, 3.0, 0.4);
    w.playSound("minecraft:entity.enderdragon.growl",  pos.x, pos.y, pos.z, 2.5, 0.6);
    w.playSound("minecraft:entity.lightning.thunder",   pos.x, pos.y, pos.z, 2.0, 0.8);

    // Açılış patlaması
    spawnFx(w, "lava",          pos.x, pos.y + 1, pos.z, 15, 1.5, 1.5, 1.5, 0);
    spawnFx(w, "flame",         pos.x, pos.y + 1, pos.z, 12, 1.0, 1.0, 1.0, 0.05);
    spawnFx(w, "largeexplode",  pos.x, pos.y + 1, pos.z, 2, 0.5, 0.5, 0.5, 0);

    var t = 0;
    function rageLoop(ctx) {
        if (t >= dur) {
            var pp2 = ctx.getPlayer();
            if (pp2) {
                var p2 = pp2.getPosition();
                ctx.getWorld().playSound("minecraft:block.beacon.deactivate", p2.x, p2.y, p2.z, 2.0, 1.0);
                pp2.sendTitleDurations(0, 20, 5);
                pp2.sendTitle("§7§lRage Bitti");
            }
            return;
        }
        var pp = ctx.getPlayer();
        if (!pp) return;
        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var cx = ppos.x, cy = ppos.y + 1, cz = ppos.z;

        // Alev aura
        if (t % 2 === 0) {
            for (var i = 0; i < 3; i++) {
                var a = (i / 3) * Math.PI * 2 + t * 0.2;
                spawnFx(ww, "flame", cx + Math.cos(a)*1.2, cy + Math.sin(t*0.1)*0.5, cz + Math.sin(a)*1.2, 1, 0, 0, 0, 0.01);
                spawnFx(ww, "lava",  cx + Math.cos(a+1)*0.8, cy - 0.5, cz + Math.sin(a+1)*0.8, 1, 0, 0, 0, 0);
            }
        }

        // Kırmızı göz efekti
        if (t % 5 === 0) {
            spawnFx(ww, "reddust", cx, cy + 0.8, cz, 2, 0.1, 0.05, 0.1, 0);
        }

        // Rage ses
        if (t % 30 === 0) {
            ww.playSound("minecraft:entity.blaze.burn", cx, cy, cz, 0.5, 0.5);
        }

        t++;
        ctx.scheduleScript(1, rageLoop);
    }
    c.scheduleScript(1, rageLoop);
}

// =====================================================================
//  6) SEISMIC STOMP — Havaya zıpla + yere çarp
//     Güçlü zemin şok dalgası
// =====================================================================
function doStomp(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "stomp")) return;
    setCooldown(p, "stomp");

    var w = c.getWorld();
    var pos = p.getPosition();

    p.sendTitleDurations(0, 25, 8);
    p.sendTitle("§6§l💀 SEISMIC STOMP 💀");

    // Yukarı fırlat
    p.addMotion(0, 1.8, 0);
    w.playSound("minecraft:entity.firework.launch", pos.x, pos.y, pos.z, 2.0, 0.5);
    spawnFx(w, "cloud", pos.x, pos.y, pos.z, 10, 0.5, 0.1, 0.5, 0.05);

    // Yere inmeyi bekle
    var waitT = 0;
    var phase = 0; // 0=yükseliş, 1=düşüş bekle

    function stompWait(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        waitT++;

        if (waitT > 100) return; // Timeout

        var onG = pp.isOnGround();

        if (phase === 0) {
            // Yükselme fazı — yerde değilken faz 1'e geç
            if (!onG && waitT > 3) phase = 1;
            ctx.scheduleScript(1, stompWait);
            return;
        }

        // Düşüş fazı — yere değince STOMP
        if (!onG) {
            // Düşerken hızlandır
            pp.addMotion(0, -0.3, 0);

            var ppos = pp.getPosition();
            spawnFx(ctx.getWorld(), "flame", ppos.x, ppos.y, ppos.z, 2, 0.1, 0.1, 0.1, 0.02);
            ctx.scheduleScript(1, stompWait);
            return;
        }

        // === YERE ÇARPTI ===
        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var cx = ppos.x, cy = ppos.y, cz = ppos.z;

        pp.executeCommand("mp event trigger @s ezoicfly3");
        pp.setFallDistance(0);

        ww.playSound("minecraft:entity.generic.explode",    cx, cy, cz, 4.0, 0.3);
        ww.playSound("minecraft:entity.lightning.thunder",  cx, cy, cz, 3.0, 0.5);
        ww.playSound("minecraft:block.anvil.land",          cx, cy, cz, 3.0, 0.4);
        ww.playSound("minecraft:entity.wither.break_block", cx, cy, cz, 2.5, 0.6);

        spawnFx(ww, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);
        spawnFx(ww, "largeexplode",  cx, cy+0.3, cz, 3, 1.0, 0.3, 1.0, 0);
        spawnFx(ww, "largesmoke",    cx, cy, cz, 12, 1.5, 0.5, 1.5, 0.05);
        spawnFx(ww, "cloud",         cx, cy+0.2, cz, 10, 2.0, 0.2, 2.0, 0.08);

        // Entity push (10 blok)
        var ents = ww.getEntities(cx, cy + 1, cz, 10);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(pp) || isEzoic(e)) continue;
            if (!e.isLivingBase()) continue;
            var ep = e.getPosition();
            var dx = ep.x - cx, dz = ep.z - cz;
            var d = Math.sqrt(dx*dx + dz*dz);
            if (d < 0.01) d = 0.01;
            var f = 3.0 * (1 - Math.min(d, 10)/10) + 0.5;
            e.addMotion((dx/d)*f, 0.8 + f*0.2, (dz/d)*f);
            e.setFallDistance(0);
            e.damage(20);
        }

        // Krater
        destroyCrater(ctx, cx, cy, cz, 4);

        // Zemin şok dalgası
        var wt = 0;
        var wStep = 1.5;
        function groundWave(sc) {
            var gr = wt * wStep;
            if (gr >= 10) return;
            var sw = sc.getWorld();
            var gpts = Math.min(16, 8 + Math.floor(gr));
            for (var gi = 0; gi < gpts; gi++) {
                var ga = (gi / gpts) * Math.PI * 2;
                var gx = cx + Math.cos(ga) * gr;
                var gz = cz + Math.sin(ga) * gr;
                spawnFx(sw, "cloud",         gx, cy+0.15, gz, 2, 0.05, 0.02, 0.05, 0.01);
                spawnFx(sw, "fireworksSpark", gx, cy+0.1,  gz, 1, 0, 0, 0, 0.02);
            }
            if (wt % 2 === 0) {
                sw.playSound("minecraft:entity.blaze.shoot", cx, cy, cz, 0.6, 1.5 - gr*0.06);
            }
            wt++;
            sc.scheduleScript(1, groundWave);
        }
        ctx.scheduleScript(1, groundWave);
    }
    c.scheduleScript(3, stompWait);
}

// =====================================================================
//  7) SPEED BLITZ — Hipersonik Deşarj
//     Menzildeki düşmanlara ışınlanıp vurur ve başlangıç yerine döner
// =====================================================================
function doSpeedBlitz(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    if (onCooldown(p, "speedblitz")) return;

    var w = c.getWorld();
    var startPos = p.getPosition();
    
    // Yakındaki hedefleri bul
    var targets = [];
    var ents = w.getEntities(startPos.x, startPos.y, startPos.z, 12);
    for (var i = 0; i < ents.size(); i++) {
        var e = ents.get(i);
        if (e.isSame(p) || isEzoic(e)) continue;
        if (!e.isLivingBase()) continue;
        targets.push(e);
    }

    if (targets.length === 0) {
        p.send("§7[Viltrumite] §cYakınlarda hedef bulunamadı!");
        return;
    }

    // Cooldown sadece başarılı hedeflenmede başlasın
    setCooldown(p, "speedblitz");

    p.sendTitleDurations(0, 15, 5);
    p.sendTitle("§b§l⚡ SPEED BLITZ ⚡");
    w.playSound("minecraft:entity.enderdragon.flap", startPos.x, startPos.y, startPos.z, 2.0, 1.8);
    spawnFx(w, "largesmoke", startPos.x, startPos.y + 0.5, startPos.z, 15, 0.4, 0.4, 0.4, 0.05);

    var maxBlitz = Math.min(targets.length, 6);
    var idx = 0;

    function blitzNext(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        var ww = ctx.getWorld();

        if (idx >= maxBlitz) {
            // Başlangıç noktasına geri ışınlan
            pp.setPosition(startPos.x, startPos.y, startPos.z);
            pp.setMotion(0, 0, 0);
            pp.setFallDistance(0);
            
            ww.playSound("minecraft:entity.firework.large_blast", startPos.x, startPos.y, startPos.z, 1.5, 1.2);
            ww.playSound("minecraft:entity.enderdragon.flap", startPos.x, startPos.y, startPos.z, 1.5, 1.5);
            spawnFx(ww, "cloud", startPos.x, startPos.y + 0.5, startPos.z, 15, 0.5, 0.5, 0.5, 0.05);
            return;
        }

        var t = targets[idx];
        if (t && t.isLivingBase() && t.getHp() > 0) {
            var tpos = t.getPosition();
            var look = t.getLook();
            
            // Hedefin arkasına ışınlan
            var bx = tpos.x - look.x * 1.5;
            var by = tpos.y;
            var bz = tpos.z - look.z * 1.5;

            pp.setPosition(bx, by, bz);
            pp.setMotion(0, 0, 0);
            pp.setFallDistance(0);
            pp.swingArm();

            // Hasar ver + fırlat
            t.damage(15);
            t.addMotion(look.x * 1.5, 0.4, look.z * 1.5);

            // Efektler
            ww.playSound("minecraft:entity.generic.explode", tpos.x, tpos.y, tpos.z, 1.0, 1.6);
            ww.playSound("minecraft:entity.blaze.shoot", tpos.x, tpos.y, tpos.z, 1.5, 1.5);
            spawnFx(ww, "sweepAttack", tpos.x, tpos.y + 1, tpos.z, 1, 0, 0, 0, 0);
            spawnFx(ww, "fireworksSpark", tpos.x, tpos.y + 1, tpos.z, 4, 0.1, 0.1, 0.1, 0.05);
            spawnFx(ww, "cloud", tpos.x, tpos.y + 0.5, tpos.z, 3, 0.2, 0.2, 0.2, 0.02);
        }

        idx++;
        ctx.scheduleScript(2, blitzNext);
    }

    c.scheduleScript(1, blitzNext);
}


