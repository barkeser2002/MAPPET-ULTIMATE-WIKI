// =====================================================================
//  EZOIC RADYASYON — 5 ability'lik unified script (Mappet 1.12.2)
// =====================================================================
//  Hepsi 3 saniyelik (60 tick) shared CHARGING ile başlar.
//
//   1) blast   — 30 blok AOE radyasyon patlaması, herkesi push,
//                etkilenen herkese "mp event trigger @s ezodm" çalışır.
//   2) beam    — Bakış yönüne 30 blok ilerleyen mermi, hedefte patlar,
//                etkilenen herkese "ezodm" çalışır.
//   3) slam    — Yere vurma dalgası. Önce "ezoanim" çalışır (oyuncu kendi
//                morphunu/animasyonunu event içinde yapar), 15 tick sonra
//                radyasyon dalgası dışa yayılır. Vurulanlara "ezodm2".
//   4) shield  — 10 saniye yansıtıcı kalkan. Önce "ezoanim2" çalışır.
//                Kalkan süresince:
//                  • states.ezo_shield = 1 (kendi damage event'in
//                    bu flag'i okuyup hasarı geri vermeli)
//                  • yakındaki düşmanlar otomatik geri itilir
//                  • bbgun/arrow vb. yaklaşan projectile'lar tersine döner
//   5) speed   — 10 saniye boyunca süper hız + zıplama + iz partikülleri.
//
//  KURALLAR:
//   • Partikül animasyonları yoğun kısmı 15 blok yarıçapında — sunucu
//     çökmesin diye dış halka seyrek tutuldu.
//   • Patlayan bloklar ~4 saniye sonra otomatik geri yüklenir.
//   • "Ezoic" adlı oyuncu hiçbir push/event/damage etkisi almaz.
//
//  KURULUM (Mappet GUI):
//   • Bu dosyayı "ezoic_radyasyon" adıyla kaydet.
//   • 5 ayrı Custom Item oluştur, her birine "On Right Click" tetiği bağla:
//        Script: ezoic_radyasyon   Entry function:  ability1
//                                  Entry function:  ability2
//                                  Entry function:  ability3
//                                  Entry function:  ability4
//                                  Entry function:  ability5
//     (Veya 1 ana itemde main() menüsü olarak da kullanabilirsin.)
//   • "ezodm", "ezodm2", "ezoanim", "ezoanim2" Mappet event'lerini ayrıca
//     hazırla — bu script onları executeCommand ile tetikler.
// =====================================================================

var EZOIC_NAME      = "Ezoic";
var CHARGE_TICKS    = 60;   // 3 saniye
var INNER_RADIUS    = 15;   // partikül yoğunluk sınırı
var OUTER_RADIUS    = 30;   // gameplay etki sınırı
var RESTORE_TICKS   = 80;   // bloklar 4 saniye sonra geri gelir
var SHIELD_DURATION = 200;  // 10 saniye
var SPEED_DURATION  = 200;  // 10 saniye

// ---------- Entry noktaları ----------------------------------------
function ability1(c) { beginCharge(c, runBlast); }
function ability2(c) { beginCharge(c, runBeam);  }
function ability3(c) { beginCharge(c, runSlam);  }
function ability4(c) { beginCharge(c, runShield);}
function ability5(c) { beginCharge(c, runSpeed); }

// Doğrudan ana entry — istersen menüye bağlayabilirsin
function main(c) { ability1(c); }

// =====================================================================
//  Helpers
// =====================================================================
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    var type = mappet.getParticleType(name);
    if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
}

function isEzoic(entity) {
    try { return entity.getName() === EZOIC_NAME; } catch (e) { return false; }
}

function scheduleRestore(ctx, x, y, z, blockState) {
    ctx.scheduleScript(RESTORE_TICKS, function (cc) {
        var w = cc.getWorld();
        if (!w) return;
        var cur = w.getBlock(x, y, z);
        if (cur && cur.getBlockId() === "minecraft:air") {
            w.setBlock(blockState, x, y, z);
            var p = mappet.getParticleType("happyVillager");
            if (p) w.spawnParticles(p, true, x + 0.5, y + 0.5, z + 0.5, 4, 0.3, 0.3, 0.3, 0.02);
            w.playSound("minecraft:block.stone.place", x + 0.5, y + 0.5, z + 0.5, 0.3, 1.4);
        }
    });
}

// NoGravity'li, item drop'suz falling_block — yere düşüp blok yerleştirmez.
// Belirtilen lifetime'da silinir. Initial motion ile dışa savrulur.
var FB_LIFETIME = 14;
function spawnSafeFallingBlock(ctx, x, y, z, blockId, meta, vx, vy, vz) {
    var w = ctx.getWorld();
    var fb = null;
    try {
        var nbt = mappet.createCompound(
            '{Block:"' + blockId + '",Data:' + meta +
            ',Time:1,DropItem:0b,HurtEntities:0b,NoGravity:1b}'
        );
        fb = w.spawnEntity("minecraft:falling_block", x, y, z, nbt);
    } catch (e) { fb = null; }
    if (!fb) {
        // Fallback — raw spawn başarısız olursa atlama (gravity'li olanı spawn etmiyoruz
        // çünkü temizlenmesi garanti değil)
        return null;
    }
    try { fb.addMotion(vx, vy, vz); } catch (e) {}
    (function (entity) {
        ctx.scheduleScript(FB_LIFETIME, function () {
            try { entity.remove(); } catch (e) {}
        });
    })(fb);
    return fb;
}

function destroySphere(ctx, cx, cy, cz, radius, throwBlocks) {
    var w = ctx.getWorld();
    var airState = mappet.createBlockState("minecraft:air", 0);
    var r2 = radius * radius;
    var bxStart = Math.floor(cx - radius), bxEnd = Math.floor(cx + radius);
    var byStart = Math.floor(cy - radius), byEnd = Math.floor(cy + radius);
    var bzStart = Math.floor(cz - radius), bzEnd = Math.floor(cz + radius);

    for (var x = bxStart; x <= bxEnd; x++) {
        for (var y = byStart; y <= byEnd; y++) {
            for (var z = bzStart; z <= bzEnd; z++) {
                var ddx = x + 0.5 - cx;
                var ddy = y + 0.5 - cy;
                var ddz = z + 0.5 - cz;
                var d2 = ddx*ddx + ddy*ddy + ddz*ddz;
                if (d2 > r2) continue;
                var bs = w.getBlock(x, y, z);
                if (!bs) continue;
                var bid = bs.getBlockId();
                if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") continue;
                if (w.getTileEntity(x, y, z) !== null) continue;
                var meta = bs.getMeta();
                w.setBlock(airState, x, y, z);

                if (throwBlocks && Math.random() < 0.35) {
                    var dist = Math.sqrt(d2);
                    if (dist < 0.01) dist = 0.01;
                    var force = 0.6 + Math.random() * 0.5;
                    spawnSafeFallingBlock(ctx,
                        x + 0.5, y + 0.5, z + 0.5, bid, meta,
                        (ddx/dist) * force,
                        0.35 + Math.random() * 0.4,
                        (ddz/dist) * force);
                }
                scheduleRestore(ctx, x, y, z, bs);
            }
        }
    }
}

// =====================================================================
//  CHARGING — paylaşılan 3 saniyelik animasyon
// =====================================================================
function beginCharge(c, onComplete) {
    var p = c.getPlayer();
    if (!p) return;
    var w = c.getWorld();
    var pos = p.getPosition();

    w.playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 2.0, 0.5);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 1.5, 0.7);
    p.sendTitleDurations(0, CHARGE_TICKS, 5);
    p.sendTitle("§a§l☢ §2RADYASYON §a§l☢");

    var coreMorph = mappet.createMorph('{Name:"block",Block:"minecraft:beacon"}');
    var ringMorph = mappet.createMorph('{Name:"block",Block:"minecraft:slime"}');

    var t = 0;
    function loop(ctx) {
        var player = ctx.getPlayer();
        if (!player) return;
        var world = ctx.getWorld();
        var pp = player.getPosition();
        var cx = pp.x, cy = pp.y + 1, cz = pp.z;
        var prog = t / CHARGE_TICKS;

        // 6-strand sarmal — gitgide merkeze çöker
        for (var s = 0; s < 6; s++) {
            var off = (s / 6) * Math.PI * 2;
            var rad = 3.5 * (1 - prog * 0.65);
            var a = t * 0.35 + off;
            var x = cx + Math.cos(a) * rad;
            var y = cy + Math.sin(t * 0.15 + off) * 1.4;
            var z = cz + Math.sin(a) * rad;
            spawnFx(world, "happyVillager", x, y, z, 2, 0.05, 0.05, 0.05, 0.01);
            spawnFx(world, "slime",         x, y, z, 1, 0.0,  0.0,  0.0,  0.0);
        }

        // Yerden yukarı yükselen radyoaktif ışıklar
        for (var u = 0; u < 4; u++) {
            var ua = Math.random() * Math.PI * 2;
            var ur = Math.random() * 2.8;
            var ux = cx + Math.cos(ua) * ur;
            var uz = cz + Math.sin(ua) * ur;
            spawnFx(world, "endRod", ux, cy - 0.8 + prog * 2.5, uz, 1, 0.0, 0.4, 0.0, 0.05);
        }

        // Çekirdek (yarıdan sonra)
        if (prog > 0.4) {
            world.displayMorph(coreMorph, 2, cx, cy + 0.8, cz, t * 30, t * 30, 64, null);
            spawnFx(world, "dragonbreath", cx, cy + 1, cz, 6, 0.3, 0.3, 0.3, 0.02);
        }

        // Şarj dolarken radyasyon halkası
        if (t % 6 === 0 && prog > 0.3) {
            var ringR = 1.5 + prog * 1.5;
            for (var rp = 0; rp < 10; rp++) {
                var ra = (rp / 10) * Math.PI * 2;
                world.displayMorph(ringMorph, 3,
                    cx + Math.cos(ra) * ringR, cy + 0.1, cz + Math.sin(ra) * ringR,
                    ra * 180 / Math.PI, 0, 64, null);
            }
        }

        // Geiger tıkırtı
        if (t % 4 === 0) {
            var pitch = 0.5 + prog * 1.2;
            world.playSound("minecraft:block.note.hat",         cx, cy, cz, 1.2, pitch);
            world.playSound("minecraft:block.comparator.click", cx, cy, cz, 0.7, pitch);
        }

        if (t >= CHARGE_TICKS) {
            world.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, 2.5, 1.4);
            world.playSound("minecraft:entity.wither.spawn",      cx, cy, cz, 1.5, 1.2);
            onComplete(ctx);
            return;
        }
        t++;
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  1) BLAST — 30 blok AOE radyasyon patlaması
// =====================================================================
function runBlast(c) {
    var p = c.getPlayer();
    if (!p) return;
    var w = c.getWorld();
    var pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;

    p.sendTitleDurations(0, 25, 10);
    p.sendTitle("§a§l☢ PATLAMA ☢");

    w.playSound("minecraft:entity.generic.explode",     cx, cy, cz, 4.0, 0.4);
    w.playSound("minecraft:entity.wither.spawn",        cx, cy, cz, 3.0, 0.5);
    w.playSound("minecraft:entity.lightning.thunder",   cx, cy, cz, 4.0, 0.6);
    w.playSound("minecraft:entity.enderdragon_fireball.explode", cx, cy, cz, 3.5, 0.7);

    spawnFx(w, "hugeexplosion", cx, cy, cz, 8, 1.0, 1.0, 1.0, 0.0);
    spawnFx(w, "largeexplode",  cx, cy, cz, 6, 2.0, 2.0, 2.0, 0.0);

    // İç dolgu — 15 blok içinde yoğun radyasyon bulutu
    for (var i = 0; i < 90; i++) {
        var ang = Math.random() * Math.PI * 2;
        var r   = Math.random() * INNER_RADIUS;
        var px  = cx + Math.cos(ang) * r;
        var pz  = cz + Math.sin(ang) * r;
        var py  = cy + Math.random() * 4;
        spawnFx(w, "happyVillager", px, py, pz, 2, 0.3, 0.3, 0.3, 0.02);
        spawnFx(w, "dragonbreath",  px, py, pz, 1, 0.5, 0.5, 0.5, 0.05);
        if (i % 3 === 0) spawnFx(w, "endRod", px, py, pz, 1, 0.1, 0.5, 0.1, 0.05);
    }

    // Dış halka (30 blok) — seyrek patlama parlamaları
    for (var k = 0; k < 24; k++) {
        var ka  = (k / 24) * Math.PI * 2;
        var krx = cx + Math.cos(ka) * OUTER_RADIUS;
        var krz = cz + Math.sin(ka) * OUTER_RADIUS;
        spawnFx(w, "largeexplode", krx, cy, krz, 1, 0.4, 0.4, 0.4, 0.0);
        spawnFx(w, "happyVillager", krx, cy + 0.5, krz, 3, 0.5, 1.0, 0.5, 0.03);
    }
    // İkinci halka 22 blokta
    for (var k2 = 0; k2 < 18; k2++) {
        var k2a = (k2 / 18) * Math.PI * 2;
        var k2x = cx + Math.cos(k2a) * 22;
        var k2z = cz + Math.sin(k2a) * 22;
        spawnFx(w, "largeexplode", k2x, cy, k2z, 1, 0.3, 0.3, 0.3, 0.0);
    }

    // 30 blok içindeki tüm canlılara push + event
    var entities = w.getEntities(cx, cy, cz, OUTER_RADIUS);
    for (var ei = 0; ei < entities.size(); ei++) {
        var e = entities.get(ei);
        if (e.isSame(p) || isEzoic(e)) continue;
        var epos = e.getPosition();
        var dx = epos.x - cx;
        var dy = epos.y - cy;
        var dz = epos.z - cz;
        var d  = Math.sqrt(dx*dx + dy*dy + dz*dz);
        if (d < 0.01) d = 0.01;
        var push = 2.5 * (1 - Math.min(d, OUTER_RADIUS) / OUTER_RADIUS) + 1.2;
        e.addMotion((dx/d) * push, 1.1, (dz/d) * push);
        e.setFallDistance(0);
        e.executeCommand("/mp event trigger @s ezodm");
    }

    // Blok yıkımı — 12 blok yarıçapında küre (yıkımı 15 altında tutarak lag kontrolü)
    destroySphere(c, cx, cy, cz, 12, true);

    // Yumuşak ikinci dalga sesleri
    c.scheduleScript(8, function (ctx) {
        var ww = ctx.getWorld();
        ww.playSound("minecraft:entity.generic.explode", cx, cy, cz, 2.5, 0.3);
        spawnFx(ww, "largesmoke", cx, cy + 1, cz, 80, 6, 3, 6, 0.05);
    });
}

// =====================================================================
//  2) BEAM — Bakış yönüne 30 blok ilerleyen patlamalı mermi
// =====================================================================
function runBeam(c) {
    var p = c.getPlayer();
    if (!p) return;
    var w = c.getWorld();

    var look = p.getLook();
    var lx = look.x, ly = look.y, lz = look.z;
    var pos = p.getPosition();
    var sx = pos.x + lx * 2;
    var sy = pos.y + p.getEyeHeight() + ly * 2;
    var sz = pos.z + lz * 2;

    p.sendTitleDurations(0, 25, 10);
    p.sendTitle("§a§l☢ BEAM ☢");
    w.playSound("minecraft:entity.wither.shoot",       sx, sy, sz, 3.5, 0.4);
    w.playSound("minecraft:entity.firework.launch",    sx, sy, sz, 3.0, 0.2);

    var coreMorph = mappet.createMorph('{Name:"block",Block:"minecraft:beacon"}');
    var beamMorph = mappet.createMorph('{Name:"block",Block:"minecraft:emerald_block"}');
    var ringMorph = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');

    // Look'a dik right/up vektörleri (şok halkaları için)
    var horizLen = Math.sqrt(lx*lx + lz*lz);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lz / horizLen; rightZ = -lx / horizLen; }
    var upX = ly * rightZ;
    var upY = lz * rightX - lx * rightZ;
    var upZ = -ly * rightX;

    var speed    = 2.0;
    var maxDist  = OUTER_RADIUS;
    var px = sx, py = sy, pz = sz;
    var travelled = 0;
    var step = 0;
    var done = false;

    function explodeAt(cx, cy, cz, ctx) {
        var ww = ctx.getWorld();
        ww.playSound("minecraft:entity.generic.explode",   cx, cy, cz, 4.0, 0.5);
        ww.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, 3.0, 0.8);
        ww.playSound("minecraft:entity.enderdragon_fireball.explode", cx, cy, cz, 3.0, 0.7);

        spawnFx(ww, "hugeexplosion", cx, cy, cz, 6, 0.5, 0.5, 0.5, 0.0);
        spawnFx(ww, "largeexplode",  cx, cy, cz, 5, 1.5, 1.5, 1.5, 0.0);

        // 10 blok yarıçapında patlama bulutu (15 altında)
        for (var i = 0; i < 80; i++) {
            var a  = Math.random() * Math.PI * 2;
            var rr = Math.random() * 10;
            var rx = cx + Math.cos(a) * rr;
            var rz = cz + Math.sin(a) * rr;
            var ry = cy + (Math.random() - 0.3) * 4;
            spawnFx(ww, "happyVillager", rx, ry, rz, 2, 0.3, 0.3, 0.3, 0.02);
            spawnFx(ww, "dragonbreath",  rx, ry, rz, 1, 0.4, 0.4, 0.4, 0.05);
            if (i % 4 === 0) spawnFx(ww, "endRod", rx, ry, rz, 1, 0.0, 0.0, 0.0, 0.0);
        }
        spawnFx(ww, "largesmoke", cx, cy + 1, cz, 60, 4, 3, 4, 0.05);

        // Etrafa push + event
        var ents = ww.getEntities(cx, cy, cz, 12);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(p) || isEzoic(e)) continue;
            var epos = e.getPosition();
            var dx = epos.x - cx, dy = epos.y - cy, dz = epos.z - cz;
            var d  = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (d < 0.01) d = 0.01;
            var pf = 2.2 * (1 - Math.min(d, 12) / 12) + 0.8;
            e.addMotion((dx/d) * pf, 0.9, (dz/d) * pf);
            e.setFallDistance(0);
            e.executeCommand("/mp event trigger @s ezodm");
        }

        // Bloklar (5 blok yarıçapı patlama kraterı)
        destroySphere(ctx, cx, cy, cz, 5, true);
    }

    function loop(ctx) {
        if (done) return;
        var ww = ctx.getWorld();
        var subSteps = 4;

        for (var ss = 0; ss < subSteps; ss++) {
            px += lx * (speed / subSteps);
            py += ly * (speed / subSteps);
            pz += lz * (speed / subSteps);
            travelled += speed / subSteps;

            // Sürekli trail particle
            spawnFx(ww, "happyVillager", px, py, pz, 4, 0.3, 0.3, 0.3, 0.02);
            spawnFx(ww, "dragonbreath",  px, py, pz, 2, 0.25, 0.25, 0.25, 0.03);
            spawnFx(ww, "endRod",        px, py, pz, 2, 0.15, 0.15, 0.15, 0.05);

            // Blok engeline çarptıysak patla
            var bs = ww.getBlock(Math.floor(px), Math.floor(py), Math.floor(pz));
            if (bs) {
                var bid = bs.getBlockId();
                if (bid !== "minecraft:air" && bid !== "minecraft:water" && bid !== "minecraft:flowing_water") {
                    done = true;
                    explodeAt(px, py, pz, ctx);
                    return;
                }
            }

            // Canlı çarpma — caster hariç ilk canlıya çarp
            var ents = ww.getEntities(px, py, pz, 2.5);
            for (var ei = 0; ei < ents.size(); ei++) {
                var e = ents.get(ei);
                if (e.isSame(p) || isEzoic(e)) continue;
                if (!e.isLivingBase()) continue;
                done = true;
                explodeAt(px, py, pz, ctx);
                return;
            }

            if (travelled >= maxDist) {
                done = true;
                explodeAt(px, py, pz, ctx);
                return;
            }
        }

        // Çift katmanlı dönen çekirdek
        ww.displayMorph(coreMorph, 3, px, py, pz, step * 30,  step * 30, 96, null);
        ww.displayMorph(beamMorph, 3, px, py, pz, step * -45, step * 20, 96, null);

        // Şok halkası her 2 step'te
        if (step % 2 === 0) {
            var rr = 1.5;
            for (var rp = 0; rp < 8; rp++) {
                var ra  = (rp / 8) * Math.PI * 2 + step * 0.4;
                var rca = Math.cos(ra), rsa = Math.sin(ra);
                var rx = px + (rightX * rca + upX * rsa) * rr;
                var ry = py + (upY * rsa) * rr;
                var rz = pz + (rightZ * rca + upZ * rsa) * rr;
                ww.displayMorph(ringMorph, 3, rx, ry, rz, ra * 180 / Math.PI, 0, 96, null);
                spawnFx(ww, "endRod", rx, ry, rz, 1, 0.0, 0.0, 0.0, 0.0);
            }
        }

        if (step % 3 === 0) {
            ww.playSound("minecraft:entity.wither.shoot", px, py, pz, 1.5, 0.5);
        }

        step++;
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  3) SLAM — Yere vurma radyasyon dalgası
//     • Önce  "mp event trigger @s ezoanim"  -> oyuncu kendi morphunu yapar
//     • 15 tick sonra dalga başlar
//     • Etkilenenlere "mp event trigger @s ezodm2"
// =====================================================================
function runSlam(c) {
    var p = c.getPlayer();
    if (!p) return;

    // Animasyon event'ini hemen tetikle
    p.executeCommand("/mp event trigger @s ezoanim");
    p.sendTitleDurations(0, 25, 10);
    p.sendTitle("§a§l☢ SLAM ☢");

    // 15 tick anim payı bırak, sonra dalga
    c.scheduleScript(15, function (ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var cx = ppos.x, cy = ppos.y, cz = ppos.z;

        ww.playSound("minecraft:entity.generic.explode", cx, cy, cz, 4.0, 0.3);
        ww.playSound("minecraft:block.anvil.land",       cx, cy, cz, 3.0, 0.5);
        ww.playSound("minecraft:entity.wither.spawn",    cx, cy, cz, 2.5, 0.5);
        ww.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, 3.0, 0.6);

        spawnFx(ww, "hugeexplosion", cx, cy + 0.1, cz, 3, 0.5, 0.0, 0.5, 0.0);
        spawnFx(ww, "largeexplode",  cx, cy + 0.1, cz, 4, 0.5, 0.0, 0.5, 0.0);

        // Tüm hedefleri başta topla, vuruş zamanını mesafeye göre ayarla
        var step = 1.5; // blok / tick
        var ents = ww.getEntities(cx, cy, cz, OUTER_RADIUS);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(pp) || isEzoic(e)) continue;
            var epos = e.getPosition();
            var dx = epos.x - cx, dz = epos.z - cz;
            var dist = Math.sqrt(dx*dx + dz*dz);
            var hitTick = Math.max(1, Math.floor(dist / step));
            (function (ent, hx, hz, dd) {
                ctx.scheduleScript(hitTick, function (cc) {
                    if (!ent) return;
                    var de = dd < 0.01 ? 0.01 : dd;
                    ent.addMotion((hx / de) * 2.6, 1.3, (hz / de) * 2.6);
                    ent.setFallDistance(0);
                    ent.executeCommand("/mp event trigger @s ezodm2");
                    var ep2 = ent.getPosition();
                    spawnFx(cc.getWorld(), "largeexplode", ep2.x, ep2.y + 1, ep2.z, 1, 0.2, 0.2, 0.2, 0.0);
                    spawnFx(cc.getWorld(), "happyVillager", ep2.x, ep2.y + 1, ep2.z, 12, 0.5, 1.0, 0.5, 0.1);
                });
            })(e, dx, dz, dist);
        }

        // Dalga halkası dışa yayılır
        var waveT = 0;
        function waveLoop(wctx) {
            if (waveT * step >= OUTER_RADIUS) return;
            var ww2 = wctx.getWorld();
            var r = waveT * step;
            var pts = Math.min(56, Math.floor(10 + r * 1.6));

            for (var i = 0; i < pts; i++) {
                var a  = (i / pts) * Math.PI * 2;
                var rx = cx + Math.cos(a) * r;
                var rz = cz + Math.sin(a) * r;

                if (r <= INNER_RADIUS) {
                    spawnFx(ww2, "happyVillager", rx, cy + 0.5, rz, 3, 0.2, 0.8, 0.2, 0.05);
                    spawnFx(ww2, "endRod",        rx, cy + 0.3, rz, 2, 0.1, 0.5, 0.1, 0.08);
                    spawnFx(ww2, "dragonbreath",  rx, cy + 0.5, rz, 2, 0.3, 0.5, 0.3, 0.02);
                    if (i % 4 === 0) spawnFx(ww2, "largesmoke", rx, cy + 0.3, rz, 1, 0.3, 0.3, 0.3, 0.02);
                } else {
                    // Dışta seyreklesir
                    spawnFx(ww2, "happyVillager", rx, cy + 0.5, rz, 1, 0.2, 0.4, 0.2, 0.02);
                    if (i % 2 === 0) spawnFx(ww2, "largeexplode", rx, cy + 0.3, rz, 1, 0.0, 0.0, 0.0, 0.0);
                }
            }

            // Yüzeysel yıkım sadece iç halkada (ilk 6 blok)
            if (waveT < 6) {
                var seedCount = 4 + Math.floor(r);
                for (var sd = 0; sd < seedCount; sd++) {
                    var sda  = Math.random() * Math.PI * 2;
                    var sdr  = r * (0.8 + Math.random() * 0.2);
                    var sdx  = Math.floor(cx + Math.cos(sda) * sdr);
                    var sdz  = Math.floor(cz + Math.sin(sda) * sdr);
                    var sdy  = Math.floor(cy);
                    var bs   = ww2.getBlock(sdx, sdy, sdz);
                    if (!bs) continue;
                    var bid = bs.getBlockId();
                    if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") continue;
                    if (ww2.getTileEntity(sdx, sdy, sdz) !== null) continue;
                    ww2.setBlock(mappet.createBlockState("minecraft:air", 0), sdx, sdy, sdz);
                    scheduleRestore(wctx, sdx, sdy, sdz, bs);
                }
            }

            if (waveT % 2 === 0) {
                ww2.playSound("minecraft:entity.generic.explode", cx, cy, cz, 0.8, 0.5 + waveT * 0.04);
            }

            waveT++;
            wctx.scheduleScript(1, waveLoop);
        }
        waveLoop(ctx);
    });
}

// =====================================================================
//  4) SHIELD — Yansıtıcı kalkan (10 sn)
//     • Önce  "mp event trigger @s ezoanim2"
//     • states.ezo_shield = 1 (kendi damage event'inde oku, hasarı geri ver)
//     • Yakındaki düşmanları auto-push
//     • Yaklaşan projectile'ları tersine çevir
// =====================================================================
function runShield(c) {
    var p = c.getPlayer();
    if (!p) return;

    p.executeCommand("/mp event trigger @s ezoanim2");

    var st = p.getStates();
    if (st) st.setNumber("ezo_shield", 1);

    p.sendTitleDurations(0, SHIELD_DURATION, 20);
    p.sendTitle("§a§l⛨ KALKAN ⛨");

    var w = c.getWorld();
    var pos = p.getPosition();
    w.playSound("minecraft:block.beacon.activate",  pos.x, pos.y, pos.z, 3.0, 1.4);
    w.playSound("minecraft:item.shield.block",      pos.x, pos.y, pos.z, 3.0, 0.6);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 2.0, 1.0);

    var t = 0;
    function shieldLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        if (t >= SHIELD_DURATION) {
            var s2 = pp.getStates();
            if (s2) s2.setNumber("ezo_shield", 0);
            var pe = pp.getPosition();
            ctx.getWorld().playSound("minecraft:block.beacon.deactivate", pe.x, pe.y, pe.z, 2.0, 1.0);
            pp.sendTitleDurations(5, 20, 5);
            pp.sendTitle("§7§lKalkan Bitti");
            return;
        }

        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var cx = ppos.x, cy = ppos.y + 1, cz = ppos.z;

        // Animasyonlu küre — 16 meridyen × 4 enlem
        for (var i = 0; i < 16; i++) {
            var theta = (i / 16) * Math.PI * 2 + t * 0.12;
            for (var j = 1; j < 4; j++) {
                var phi = (j / 4) * Math.PI;
                var r   = 2.0;
                var sx  = cx + Math.sin(phi) * Math.cos(theta) * r;
                var sy  = cy + Math.cos(phi) * r;
                var sz  = cz + Math.sin(phi) * Math.sin(theta) * r;
                spawnFx(ww, "happyVillager", sx, sy, sz, 1, 0.0, 0.0, 0.0, 0.0);
                if (j === 2) spawnFx(ww, "endRod", sx, sy, sz, 1, 0.0, 0.0, 0.0, 0.0);
            }
        }

        // Çekirdek aura
        if (t % 4 === 0) {
            spawnFx(ww, "dragonbreath", cx, cy, cz, 6, 0.5, 0.5, 0.5, 0.02);
        }

        // Yakın düşmanları it (melee korumalı)
        var ents = ww.getEntities(cx, cy, cz, 4.0);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(pp) || isEzoic(e)) continue;
            var epos = e.getPosition();
            var dx = epos.x - cx, dy = epos.y - (cy - 0.5), dz = epos.z - cz;
            var d2 = dx*dx + dz*dz;

            if (e.isLivingBase()) {
                var d = Math.sqrt(d2);
                if (d > 0.01 && d < 3.0) {
                    e.addMotion((dx/d) * 1.4, 0.35, (dz/d) * 1.4);
                }
            } else {
                // Projectile yansıtma — bana yaklaşıyorsa motion'ı tersine çevir
                var em = null;
                try { em = e.getMotion(); } catch (err) { em = null; }
                if (em && (em.x !== 0 || em.y !== 0 || em.z !== 0)) {
                    var toMeX = cx - epos.x;
                    var toMeY = cy - epos.y;
                    var toMeZ = cz - epos.z;
                    var dot = em.x * toMeX + em.y * toMeY + em.z * toMeZ;
                    if (dot > 0.05) {
                        try {
                            e.setMotion(-em.x * 1.6, -em.y * 1.6 + 0.2, -em.z * 1.6);
                            spawnFx(ww, "largeexplode", epos.x, epos.y, epos.z, 2, 0.1, 0.1, 0.1, 0.0);
                            spawnFx(ww, "endRod",       epos.x, epos.y, epos.z, 10, 0.2, 0.2, 0.2, 0.2);
                            ww.playSound("minecraft:block.glass.break", epos.x, epos.y, epos.z, 1.0, 1.6);
                        } catch (e2) {}
                    }
                }
            }
        }

        // Ambient hum
        if (t % 12 === 0) {
            ww.playSound("minecraft:block.beacon.ambient", cx, cy, cz, 0.8, 1.5);
        }

        t++;
        ctx.scheduleScript(1, shieldLoop);
    }
    c.scheduleScript(1, shieldLoop);
}

// =====================================================================
//  5) SPEED — 10 saniye süper hız + iz partikülleri
// =====================================================================
function runSpeed(c) {
    var p = c.getPlayer();
    if (!p) return;
    var w = c.getWorld();

    var speedPot = mappet.getPotion("speed");
    if (speedPot) p.applyPotion(speedPot, SPEED_DURATION, 4, false); // Speed V
    var jumpPot = mappet.getPotion("jump_boost");
    if (jumpPot) p.applyPotion(jumpPot, SPEED_DURATION, 2, false);
    var resPot = mappet.getPotion("resistance");
    if (resPot) p.applyPotion(resPot, SPEED_DURATION, 1, false);

    var pos = p.getPosition();
    w.playSound("minecraft:entity.firework.launch",   pos.x, pos.y, pos.z, 2.5, 2.0);
    w.playSound("minecraft:block.beacon.activate",    pos.x, pos.y, pos.z, 2.0, 1.8);
    w.playSound("minecraft:entity.horse.gallop",      pos.x, pos.y, pos.z, 2.0, 1.5);

    p.sendTitleDurations(0, SPEED_DURATION, 20);
    p.sendTitle("§a§l⚡ HIZ ⚡");

    var t = 0;
    var lastX = pos.x, lastZ = pos.z;
    function speedLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        if (t >= SPEED_DURATION) {
            ctx.getWorld().playSound("minecraft:block.beacon.deactivate", pp.getPosition().x, pp.getPosition().y, pp.getPosition().z, 1.5, 1.6);
            pp.sendTitleDurations(5, 20, 5);
            pp.sendTitle("§7§lHız Bitti");
            return;
        }

        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var cx = ppos.x, cy = ppos.y, cz = ppos.z;

        // İz partikülleri
        spawnFx(ww, "happyVillager", cx, cy + 0.5, cz, 5, 0.3, 0.5, 0.3, 0.05);
        spawnFx(ww, "endRod",        cx, cy + 0.2, cz, 3, 0.2, 0.2, 0.2, 0.1);
        spawnFx(ww, "dragonbreath",  cx, cy + 0.1, cz, 2, 0.4, 0.0, 0.4, 0.02);
        spawnFx(ww, "slime",         cx, cy + 0.05, cz, 2, 0.3, 0.0, 0.3, 0.0);

        // Hız hareket vektörüne göre arkaya kuyruk
        var dx = cx - lastX, dz = cz - lastZ;
        var ds = Math.sqrt(dx*dx + dz*dz);
        if (ds > 0.05) {
            for (var k = 1; k <= 5; k++) {
                var f = k / 5;
                var tx = cx - dx * f * 2;
                var tz = cz - dz * f * 2;
                spawnFx(ww, "endRod",       tx, cy + 1.0, tz, 1, 0.0, 0.0, 0.0, 0.0);
                spawnFx(ww, "happyVillager",tx, cy + 0.5, tz, 1, 0.1, 0.1, 0.1, 0.0);
            }
            // Hareket halkası
            if (t % 4 === 0) {
                for (var rp = 0; rp < 8; rp++) {
                    var ra  = (rp / 8) * Math.PI * 2;
                    var rrr = 0.8;
                    spawnFx(ww, "happyVillager",
                        cx + Math.cos(ra) * rrr, cy + 0.05, cz + Math.sin(ra) * rrr,
                        1, 0.0, 0.0, 0.0, 0.0);
                }
            }
        }

        // Periyodik whoosh
        if (t % 8 === 0) {
            ww.playSound("minecraft:entity.minecart.riding", cx, cy, cz, 0.6, 2.0);
        }
        if (t % 16 === 0) {
            ww.playSound("minecraft:entity.firework.blast", cx, cy, cz, 0.5, 2.0);
        }

        lastX = cx; lastZ = cz;
        t++;
        ctx.scheduleScript(1, speedLoop);
    }
    c.scheduleScript(1, speedLoop);
}
