// =====================================================================
//  GOJO SATORU — UNIFIED LIMITLESS CASTER (Mappet 1.12.2)
// =====================================================================
//  Tek Mappet item ile Gojo'nun tüm tekniklerini kullan.
//    • Sağ tık -> Custom GUI menü açılır (Mappet UI, tıklanabilir butonlar)
//    • Menüden butona tıkla -> ilgili tekniği fırlatır
//
//  Teknikler:
//    1) Blue   (Cursed Technique: Lapse)        -> çek ve ez
//    2) Red    (Cursed Technique: Reversal Red) -> büyük itme & vuruş
//    3) Purple (Imaginary Technique: Hollow P.) -> 30 blok yıkım ışını
//    4) Domain (Muryōku Kūsho / Unlimited Void) -> alan: dondur & ez
//    5) Infinity (toggle)                       -> tüm hasarı reddet
//
//  Maliyet: SADECE cooldown (cursed energy YOK).
//  Menü Mappet UI ile çizilir; run_command / cheats GEREKMEZ.
//
//  Mappet GUI tarafında:
//    - Bu dosyayı  "gojo_skills"  adıyla kaydet  (SCRIPT_ID sabiti ile eşleşmeli).
//    - Yeni Custom Item oluştur, "On Right Click" tetiğine bu scripti bağla,
//      entry function = "main".
//
//  Görsel ikon URL'leri (paylaşım sunucusunda hazır):
//    https://share.bariskeser.com/gojo/blue.png
//    https://share.bariskeser.com/gojo/red.png
//    https://share.bariskeser.com/gojo/purple.png
//    https://share.bariskeser.com/gojo/infinity.png
//    https://share.bariskeser.com/gojo/limitless.png         (ana item ikonu)
//    https://share.bariskeser.com/gojo/six_eyes.png
//    https://share.bariskeser.com/gojo/blue_mastery.png
//    https://share.bariskeser.com/gojo/red_mastery.png
//    https://share.bariskeser.com/gojo/blue_chant.png
//    https://share.bariskeser.com/gojo/red_chant.png
//    https://share.bariskeser.com/gojo/purple_spark.png
//    https://share.bariskeser.com/gojo/limitless_blue.png    (projectile)
//    https://share.bariskeser.com/gojo/limitless_red.png     (projectile)
//    https://share.bariskeser.com/gojo/limitless_purple.png  (projectile)
// =====================================================================

var SCRIPT_ID = "gojo_skills";

// --------- Cooldown süreleri (milisaniye) ----------------------------
var CD_MS = {
    blue:     5000,
    red:      5000,
    purple:  20000,
    domain:  60000,  // Muryoku Kusho — ultimate
    infinity:  500   // toggle anti-spam
};

// =====================================================================
//  ENTRY: Sağ tık -> custom GUI menü (Mappet UI)
// =====================================================================
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    var infOn = p.getStates().getNumber("gojo_infinity") > 0;

    // İkinci argüman = aynı script içindeki handler fonksiyonun adı
    var ui = mappet.createUI(c, "menuHandler").background();

    // --- Başlık ---
    ui.label("§b§l⟦ GOJO SATORU ⟧")
        .rx(0.5).y(26).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x66ddff);
    ui.label("§7Limitless  •  §3Cursed Technique")
        .rx(0.5).y(42).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x55aacc);

    // --- Skill butonları (dikey dizilim) ---
    var bw = 230, bh = 26, gap = 8, top = 70;

    var bBlue = ui.button("§9§lBLUE  §7›  Cursed Technique: Lapse").id("blue");
    bBlue.rx(0.5).y(top).wh(bw, bh).anchorX(0.5).background(0x14143a);
    bBlue.tooltip("§9§lCursed Technique: Lapse\n§7Düşmanları içine çeker ve ezer.\n§8Cooldown: 5s");

    var bRed = ui.button("§c§lRED  §7›  Reversal: Red").id("red");
    bRed.rx(0.5).y(top + (bh + gap)).wh(bw, bh).anchorX(0.5).background(0x3a1414);
    bRed.tooltip("§c§lReversal: Red\n§7Ters kuvvetle herkesi geriye savurur.\n§8Cooldown: 5s");

    var bPur = ui.button("§5§lHOLLOW PURPLE  §7›  Imaginary").id("purple");
    bPur.rx(0.5).y(top + 2 * (bh + gap)).wh(bw, bh).anchorX(0.5).background(0x2a1440);
    bPur.tooltip("§5§lImaginary Technique: Hollow Purple\n§7Her şeyi yok eden yıkım ışını.\n§8Cooldown: 20s");

    var bDom = ui.button("§8§lDOMAIN  §7›  Muryōku Kūsho").id("domain");
    bDom.rx(0.5).y(top + 3 * (bh + gap)).wh(bw, bh).anchorX(0.5).background(0x101022);
    bDom.tooltip("§8§lDomain Expansion: Unlimited Void\n§d§l無量空処\n§7Sonsuz bilgiyle hedefleri dondurur.\n§8Cooldown: 60s");

    var bInf = ui.button(infinityLabel(infOn)).id("infinity");
    bInf.rx(0.5).y(top + 4 * (bh + gap)).wh(bw, bh).anchorX(0.5)
        .background(infOn ? 0x115522 : 0x333333);
    bInf.tooltip("§f§lInfinity\n§7Tüm hasarı reddeden mutlak sınırı aç/kapat.");

    // --- Kapat butonu (sağ üst) ---
    var close = ui.icon("close").id("close");
    close.rx(1, -26).y(6).wh(20, 20);

    p.openUI(ui);
}

// Infinity butonunun durumuna göre etiket
function infinityLabel(on) {
    return on
        ? "§a§l[ON]  §f§lINFINITY  §7›  Mutlak Sınır"
        : "§c§l[OFF] §f§lINFINITY  §7›  Mutlak Sınır";
}

// =====================================================================
//  HANDLER: GUI butonuna tıklanınca çalışır (getLast ile ayrıştır)
// =====================================================================
function menuHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();

    if (last === "blue") {
        cast_blue(c);
    } else if (last === "red") {
        cast_red(c);
    } else if (last === "purple") {
        cast_purple(c);
    } else if (last === "domain") {
        cast_domain(c);
    } else if (last === "infinity") {
        toggle_infinity(c);
        // Buton etiketini yeni duruma göre güncelle (auto-send)
        var on = p.getStates().getNumber("gojo_infinity") > 0;
        var btn = ctx.get("infinity");
        if (btn) {
            btn.label(infinityLabel(on));
            btn.background(on ? 0x115522 : 0x333333);
        }
    } else if (last === "close") {
        p.closeUI();
    }
}

// =====================================================================
//  COOLDOWN
// =====================================================================
function nowMs() { return Date.now(); }

function onCooldown(p, key) {
    var until = p.getStates().getNumber("gojo_cd_" + key);
    var diff = until - nowMs();
    if (diff > 0) {
        var s = (diff / 1000).toFixed(1);
        p.send("§7[Gojo] §c" + key + " §7cooldown §8(" + s + "s)");
        return true;
    }
    return false;
}
function setCooldown(p, key) {
    p.getStates().setNumber("gojo_cd_" + key, nowMs() + CD_MS[key]);
}

// =====================================================================
//  ORTAK YARDIMCILAR
// =====================================================================
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    var t = mappet.getParticleType(name);
    if (t) world.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
}

// Blockbuster "image" morph — URL'den düz tekstür (OBJ modeli yerine,
// daha güvenilir; bozulma/saydamlık derdi yok). Kullanıcının çalışan
// örneğindeki anahtarlarla birebir aynı (Lighting/Shaded/ForcedSettings).
function orbMorph(url) {
    return mappet.createMorph(
        '{Name:"blockbuster.image",Texture:"' + url + '"'
        + ',Lighting:0b,Shaded:0b,ForcedSettings:0b}'
    );
}

function lookBasis(look) {
    var lx = look.x, ly = look.y, lz = look.z;
    var hor = Math.sqrt(lx * lx + lz * lz);
    var rx, rz;
    if (hor < 0.001) { rx = 1; rz = 0; }
    else             { rx = lz / hor; rz = -lx / hor; }
    var ux = ly * rz;
    var uy = lz * rx - lx * rz;
    var uz = -ly * rx;
    return { lx: lx, ly: ly, lz: lz, rx: rx, ry: 0, rz: rz, ux: ux, uy: uy, uz: uz };
}

function shockRing(world, basis, cx, cy, cz, radius, morph, exp, twist) {
    var pts = 12;
    for (var i = 0; i < pts; i++) {
        var a = (i / pts) * Math.PI * 2 + twist;
        var ca = Math.cos(a), sa = Math.sin(a);
        var x = cx + (basis.rx * ca + basis.ux * sa) * radius;
        var y = cy + (basis.uy * sa) * radius;
        var z = cz + (basis.rz * ca + basis.uz * sa) * radius;
        world.displayMorph(morph, exp, x, y, z, (a * 180 / Math.PI), 0, 96, null);
    }
}

// Küresel partikül kabuğu (domain bariyeri için)
function domeShell(world, name, cx, cy, cz, R, latBands, twist) {
    for (var i = 1; i < latBands; i++) {
        var phi = (i / latBands) * Math.PI - Math.PI / 2; // -90° .. +90°
        var rr  = R * Math.cos(phi);
        var yy  = cy + R * Math.sin(phi);
        var per = Math.max(6, Math.floor(rr * 2.2));
        for (var j = 0; j < per; j++) {
            var a = (j / per) * Math.PI * 2 + twist + i * 0.35;
            var x = cx + Math.cos(a) * rr;
            var z = cz + Math.sin(a) * rr;
            spawnFx(world, name, x, yy, z, 1, 0, 0, 0, 0);
        }
    }
}

// Düz zemin halkası (yatay) — sadece partikül
function flatRing(world, name, cx, cy, cz, R, pts, twist) {
    for (var i = 0; i < pts; i++) {
        var a = (i / pts) * Math.PI * 2 + twist;
        spawnFx(world, name, cx + Math.cos(a) * R, cy, cz + Math.sin(a) * R, 1, 0, 0, 0, 0);
    }
}

// =====================================================================
//                          BLUE — LAPSE
//   Bakış doğrultusunda 5 blok önde bir mavi tekillik oluştur,
//   yakındaki canlıları içine çek, çarpışınca yok et.
// =====================================================================
function cast_blue(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onCooldown(p, "blue")) return;
    setCooldown(p, "blue");

    var world = c.getWorld();
    var pPos = p.getPosition();
    var eyeH = p.getEyeHeight();
    var look = p.getLook();
    var basis = lookBasis(look);

    // Hedef merkez
    var bx = pPos.x + look.x * 5;
    var by = pPos.y + eyeH + look.y * 5;
    var bz = pPos.z + look.z * 5;

    // Blockbuster image morph — URL teksturu doğrudan billboard olarak çizilir
    var blueCoreMorph = orbMorph("https://share.bariskeser.com/gojo/limitless_blue.png");
    var blueGlowMorph = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');

    p.sendTitleDurations(1, 18, 6);
    p.sendTitle("§9§lAO");

    world.playSound("minecraft:entity.lightning.thunder", bx, by, bz, 1.2, 1.6);
    world.playSound("minecraft:block.portal.trigger",     bx, by, bz, 1.0, 1.4);
    world.playSound("minecraft:entity.elder_guardian.curse", bx, by, bz, 0.6, 1.5);

    spawnFx(world, "largeexplode", bx, by, bz, 1, 0, 0, 0, 0);
    spawnFx(world, "endRod",       bx, by, bz, 60, 0.8, 0.8, 0.8, 0.4);

    var totalTicks = 30;
    var t = 0;

    function loop(ctx) {
        var w = ctx.getWorld();
        var caster = ctx.getPlayer();

        if (t >= totalTicks) {
            // Final patlama
            w.playSound("minecraft:entity.generic.explode", bx, by, bz, 2.0, 0.9);
            spawnFx(w, "hugeexplosion", bx, by, bz, 3, 0, 0, 0, 0.1);
            spawnFx(w, "largesmoke",    bx, by, bz, 80, 1.5, 1.5, 1.5, 0.05);
            shockRing(w, basis, bx, by, bz, 3.5, blueGlowMorph, 6, 0);
            return;
        }

        // Çift mavi orbit
        var ang = t * 0.7;
        for (var s = 0; s < 2; s++) {
            var off = s * Math.PI;
            var r = 1.2;
            var ox = bx + Math.cos(ang + off) * r;
            var oy = by + Math.sin(t * 0.35 + off) * (r * 0.5);
            var oz = bz + Math.sin(ang + off) * r;
            w.displayMorph(blueCoreMorph, 3, ox, oy, oz, ang * 60, 0, 96, null);
            spawnFx(w, "portal", ox, oy, oz, 6, 0.1, 0.1, 0.1, 0.05);
            spawnFx(w, "endRod", ox, oy, oz, 2, 0.05, 0.05, 0.05, 0.02);
        }

        // Çekme + hasar
        var pull = 6.0;
        var entities = w.getEntities(bx, by, bz, pull);
        for (var i = 0; i < entities.size(); i++) {
            var e = entities.get(i);
            if (e.isSame(caster)) continue;
            if (!e.isLivingBase()) continue;

            var ep = e.getPosition();
            var dx = bx - ep.x;
            var dy = by - (ep.y + e.getHeight() * 0.5);
            var dz = bz - ep.z;
            var d  = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.01) continue;

            if (d < 1.4) {
                e.damage(18);
                spawnFx(w, "largeexplode", ep.x, ep.y + 1, ep.z, 1, 0, 0, 0, 0.05);
                w.playSound("minecraft:entity.generic.explode", ep.x, ep.y, ep.z, 1.0, 1.3);
            } else {
                var f = 0.45 * (1 - d / pull);
                e.addMotion((dx / d) * f, (dy / d) * f + 0.05, (dz / d) * f);
                e.setFallDistance(0);
            }

            spawnFx(w, "portal", ep.x, ep.y + e.getHeight() * 0.5, ep.z, 4, 0.15, 0.15, 0.15, 0.05);
        }

        // Merkez aura
        spawnFx(w, "endRod",     bx, by, bz, 4, 0.2, 0.2, 0.2, 0.05);
        spawnFx(w, "witchMagic", bx, by, bz, 6, 0.3, 0.3, 0.3, 0.02);
        if (t % 4 === 0) {
            w.playSound("minecraft:block.beacon.ambient", bx, by, bz, 0.7, 1.6);
        }

        t++;
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//                          RED — REVERSAL
//   Yumruktan ilerleyen kırmızı bir küre fırlat;
//   menzilde herkesi geriye savurur, vurursa büyük hasar.
// =====================================================================
function cast_red(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onCooldown(p, "red")) return;
    setCooldown(p, "red");

    var world = c.getWorld();
    var pPos = p.getPosition();
    var eyeH = p.getEyeHeight();
    var look = p.getLook();
    var basis = lookBasis(look);

    var startX = pPos.x + look.x * 2;
    var startY = pPos.y + eyeH + look.y * 2;
    var startZ = pPos.z + look.z * 2;

    // Blockbuster image morph — URL teksturu billboard olarak
    var redCore  = orbMorph("https://share.bariskeser.com/gojo/limitless_red.png");
    var redGlow  = mappet.createMorph('{Name:"block",Block:"minecraft:magma"}');
    var ringM    = mappet.createMorph('{Name:"block",Block:"minecraft:nether_wart_block"}');

    p.sendTitleDurations(1, 20, 6);
    p.sendTitle("§c§lAKA");

    world.playSound("minecraft:entity.blaze.shoot",          startX, startY, startZ, 1.6, 0.6);
    world.playSound("minecraft:entity.generic.explode",      startX, startY, startZ, 1.2, 0.5);
    world.playSound("minecraft:entity.lightning.thunder",    startX, startY, startZ, 0.8, 1.8);

    spawnFx(world, "largeexplode", startX, startY, startZ, 2, 0.3, 0.3, 0.3, 0);
    spawnFx(world, "lava",         startX, startY, startZ, 30, 0.4, 0.4, 0.4, 0);

    var speed   = 1.5;
    var maxDist = 20;
    var killR   = 5.0;
    var coreR   = 1.6;
    var rt      = 0;
    var hitMap  = {}; // ayni varlığa iki kez vurma

    function loop(ctx) {
        var w = ctx.getWorld();
        var caster = ctx.getPlayer();
        var dist = rt * speed;
        if (dist >= maxDist) {
            // Menzil sonunda küçük şok
            w.playSound("minecraft:entity.generic.explode", startX + look.x * dist, startY + look.y * dist, startZ + look.z * dist, 1.4, 0.7);
            shockRing(w, basis, startX + look.x * dist, startY + look.y * dist, startZ + look.z * dist, 3.0, ringM, 6, 0);
            return;
        }

        var x = startX + look.x * dist;
        var y = startY + look.y * dist;
        var z = startZ + look.z * dist;

        // Üç katmanlı kırmızı küre
        w.displayMorph(redCore, 3, x, y, z, rt * 25, rt * 18, 96, null);
        w.displayMorph(redGlow, 3, x, y, z, -rt * 22, rt * 15, 96, null);

        // İz
        for (var tr = 1; tr <= 4; tr++) {
            var f = tr / 4;
            var tx = x - look.x * speed * f;
            var ty = y - look.y * speed * f;
            var tz = z - look.z * speed * f;
            spawnFx(w, "lava",     tx, ty, tz, 6,  0.2, 0.2, 0.2, 0);
            spawnFx(w, "flame",    tx, ty, tz, 10, 0.3, 0.3, 0.3, 0.02);
            spawnFx(w, "reddust",  tx, ty, tz, 12, 0.4, 0.4, 0.4, 0);
        }
        spawnFx(w, "largesmoke", x, y, z, 10, 0.5, 0.5, 0.5, 0.05);
        spawnFx(w, "flame",      x, y, z, 30, 0.6, 0.6, 0.6, 0.1);

        // Halka (her 2 tick)
        if (rt % 2 === 0) shockRing(w, basis, x, y, z, 2.0, ringM, 4, rt * 0.4);

        // Varlık taraması — REPEL
        var entities = w.getEntities(x, y, z, killR);
        for (var i = 0; i < entities.size(); i++) {
            var e = entities.get(i);
            if (e.isSame(caster)) continue;
            if (!e.isLivingBase()) continue;
            var eid = e.getUniqueId ? e.getUniqueId() : (e.getName() + i);
            if (hitMap[eid]) continue;

            var ep = e.getPosition();
            var dx = ep.x - x;
            var dy = (ep.y + e.getHeight() * 0.5) - y;
            var dz = ep.z - z;
            var d  = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.01) continue;

            if (d <= coreR) {
                e.damage(40);
                hitMap[eid] = true;
            } else {
                e.damage(15);
                hitMap[eid] = true;
            }

            // Geri savur — ana itki ışın doğrultusu + radyal bileşen
            var pushF = 2.2;
            e.addMotion(
                look.x * pushF + (dx / d) * 0.6,
                look.y * pushF + (dy / d) * 0.4 + 0.35,
                look.z * pushF + (dz / d) * 0.6
            );
            e.setFallDistance(0);
            spawnFx(w, "largeexplode", ep.x, ep.y + 1, ep.z, 1, 0, 0, 0, 0.05);
            w.playSound("minecraft:entity.generic.explode", ep.x, ep.y, ep.z, 1.0, 0.9);
        }

        if (rt % 2 === 0) {
            w.playSound("minecraft:entity.blaze.burn", x, y, z, 0.9, 0.7);
        }

        rt++;
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//          PURPLE — HOLLOW PURPLE (Kyoshiki: Murasaki) — DEV TRAIL
//   BİNA boyutunda küre + dev hasar. Giderken HER 20 BLOKTA patlar.
//   İkonik orblar Blockbuster custom tekstür (orbMorph, crossed-billboard);
//   dev küre/halka/enkaz vanilla bloklarla; sesler projectjjk modundan.
// =====================================================================
function cast_purple(c) {
    var player = c.getPlayer();
    if (!player) return;
    if (onCooldown(player, "purple")) return;
    setCooldown(player, "purple");

    var world = c.getWorld();

    // ---------- Bakış vektörü + dik eksenler ----------
    var look  = player.getLook();
    var lookX = look.x, lookY = look.y, lookZ = look.z;

    var horizLen = Math.sqrt(lookX*lookX + lookZ*lookZ);
    var rightX, rightZ;
    if (horizLen < 0.001) { rightX = 1; rightZ = 0; }
    else { rightX = lookZ / horizLen; rightZ = -lookX / horizLen; }
    var upX =  lookY * rightZ;
    var upY =  lookZ * rightX - lookX * rightZ;
    var upZ = -lookY * rightX;

    // ---------- Oyuncu verileri ----------
    var pPos = player.getPosition();
    var eyeH = player.getEyeHeight();
    var cx = pPos.x + lookX * 3;
    var cy = pPos.y + eyeH + lookY * 3;
    var cz = pPos.z + lookZ * 3;

    // ---------- Ayarlar (DEV) ----------
    var CHARGE_TICKS   = 45;
    var MAX_DIST       = 140;    // çok uzun menzil
    var FLIGHT_SPEED   = 3.0;
    var EXPLODE_EVERY  = 20;     // her 20 blokta bir patlama
    var ORB_RADIUS     = 6.0;    // kocaman küre
    var KILL_RADIUS    = 18.0;
    var CORE_RADIUS    = 11.0;
    var TUNNEL_RADIUS  = 4.0;
    var CRATER_RADIUS  = 9;
    var BLAST_AOE      = 26.0;
    var DAMAGE_OUTER   = 500;
    var VOL_BIG = 6.0;
    var VOL_AMB = 2.0;

    // ---------- Morph'lar ----------
    // İkonik orblar: Blockbuster custom tekstür (URL)
    var morphBlue    = orbMorph("https://share.bariskeser.com/gojo/limitless_blue.png");
    var morphRed     = orbMorph("https://share.bariskeser.com/gojo/limitless_red.png");
    var morphPurple  = orbMorph("https://share.bariskeser.com/gojo/limitless_purple.png");
    // Dev küre / halka / enkaz: vanilla bloklar (sağlam görsel hacim)
    var morphPurpur  = mappet.createMorph('{Name:"block",Block:"minecraft:purpur_block"}');
    var morphCore    = mappet.createMorph('{Name:"block",Block:"minecraft:obsidian"}');
    var morphRing    = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');
    var morphDiamond = mappet.createMorph('{Name:"block",Block:"minecraft:diamond_block"}');
    var morphGlow    = mappet.createMorph('{Name:"block",Block:"minecraft:glowstone"}');
    var morphMagma   = mappet.createMorph('{Name:"block",Block:"minecraft:magma"}');
    var morphGravel  = mappet.createMorph('{Name:"block",Block:"minecraft:gravel"}');
    var morphCobble  = mappet.createMorph('{Name:"block",Block:"minecraft:cobblestone"}');
    var airState     = mappet.createBlockState("minecraft:air", 0);

    var debrisMorphs = [morphGravel, morphCobble, morphMagma, morphRing, morphCore, morphGlow];

    // ---------- Yardımcı: partikül ----------
    function spawnFx(name, x, y, z, n, dx, dy, dz, spd) {
        try {
            var ty = mappet.getParticleType(name);
            if (ty) world.spawnParticles(ty, true, x, y, z, n, dx, dy, dz, spd);
        } catch (e) {}
    }

    // ---------- Yardımcı: custom-tekstür orb (çapraz billboard) ----------
    // 3 dik düzlem → tekstür her açıdan görünür (billboard derdi yok).
    function orbSprite(m, x, y, z, exp, spin) {
        world.displayMorph(m, exp, x, y, z, spin,       0,  96, null);
        world.displayMorph(m, exp, x, y, z, spin + 90,  0,  96, null);
        world.displayMorph(m, exp, x, y, z, spin + 45, 90,  96, null);
    }

    // ---------- Yardımcı: BLOKLARDAN DEV KÜRE (kabuk) ----------
    function drawSphere(ox, oy, oz, radius, morph, exp, spin, blockYaw, blockPitch) {
        var bands = 5;
        for (var b = 1; b < bands; b++) {
            var latA = (b / bands) * Math.PI;
            var yy = Math.cos(latA) * radius;
            var rr = Math.sin(latA) * radius;
            var pts = Math.max(4, Math.round(rr * 2.5));
            for (var pp = 0; pp < pts; pp++) {
                var lonA = (pp / pts) * Math.PI * 2 + spin;
                world.displayMorph(morph, exp,
                    ox + Math.cos(lonA) * rr, oy + yy, oz + Math.sin(lonA) * rr,
                    blockYaw, blockPitch, 96, null);
            }
        }
        world.displayMorph(morph, exp, ox, oy + radius, oz, blockYaw, blockPitch, 96, null);
        world.displayMorph(morph, exp, ox, oy - radius, oz, blockYaw, blockPitch, 96, null);
    }

    // ---------- Yardımcı: look'a dik blok halkası ----------
    function ringMorphs(ox, oy, oz, radius, morph, exp, phase, pts) {
        if (!pts) pts = 14;
        for (var i = 0; i < pts; i++) {
            var a  = (i / pts) * Math.PI * 2 + phase;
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
            var phi   = Math.acos(2 * Math.random() - 1);
            var spd   = power * (0.4 + Math.random() * 0.6);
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
                    var r  = (stt / ticks) * maxR;
                    var w2 = c2.getWorld();
                    var pts = 22;
                    for (var i = 0; i < pts; i++) {
                        var a  = (i / pts) * Math.PI * 2;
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
    var savedMap    = {};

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

    function restoreBatch(ctx, startIdx) {
        var w2  = ctx.getWorld();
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
        // Sesler — projectjjk modundan
        world.playSound("minecraft:entity.lightning.thunder", ex, ey, ez, VOL_BIG, 0.5);
        world.playSound("projectjjk:deep_explosion",          ex, ey, ez, VOL_BIG, 0.7);
        world.playSound("projectjjk:aec_boom_01v1",           ex, ey, ez, VOL_BIG, 1.0);
        world.playSound("projectjjk:explode",                 ex, ey, ez, 5.0, 1.0);

        // Devasa görsel
        drawSphere(ex, ey, ez, 9.0, morphGlow, 6, 0, 0, 0);
        blastDebris(ctx, ex, ey, ez, 110, 2.4, 24);
        shockwaveRing(ctx, ex, ey, ez, morphRing,    20.0, 14);
        shockwaveRing(ctx, ex, ey, ez, morphPurpur,  28.0, 18);
        shockwaveRing(ctx, ex, ey, ez, morphDiamond, 14.0, 10);

        // Devasa partikül
        spawnFx("hugeexplosion", ex, ey, ez,  28, 1.5, 1.5, 1.5, 0.1);
        spawnFx("largeexplode",  ex, ey, ez,  55, 5.0, 5.0, 5.0, 0.0);
        spawnFx("largesmoke",    ex, ey, ez, 500, 7.0, 7.0, 7.0, 0.08);
        spawnFx("dragonbreath",  ex, ey, ez, 450, 7.0, 7.0, 7.0, 0.06);
        spawnFx("endRod",        ex, ey, ez, 280, 3.5, 3.5, 3.5, 0.8);
        spawnFx("flame",         ex, ey, ez, 120, 3.0, 3.0, 3.0, 0.1);

        // Dev krater yıkımı
        destroySphere(ex, ey, ez, CRATER_RADIUS);

        // Patlama anında geniş öldürme
        var ents = world.getEntities(ex, ey, ez, BLAST_AOE);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            if (e.isSame(player)) continue;
            var eP = e.getPosition();
            var d  = Math.sqrt((ex-eP.x)*(ex-eP.x) + (ey-eP.y)*(ey-eP.y) + (ez-eP.z)*(ez-eP.z));
            if (d <= BLAST_AOE) {
                e.setFallDistance(0);
                e.kill();
            }
        }
    }

    // ---------- Hedef çekme (entity'ye cast edilirse) ----------
    var target    = c.getObject();
    var hasTarget = (target && target.isLivingBase && target.isLivingBase() && !target.isSame(player));
    if (hasTarget) {
        target.setPosition(pPos.x + lookX * 6, pPos.y + eyeH + lookY * 6 - 0.5, pPos.z + lookZ * 6);
        try {
            var slowP = mappet.getPotion("slowness");
            var weakP = mappet.getPotion("weakness");
            if (slowP) target.applyPotion(slowP, 80, 10, false);
            if (weakP) target.applyPotion(weakP, 80, 10, false);
        } catch (e) {}
    }

    player.sendTitleDurations(2, 30, 10);
    player.sendTitle("§5§lH O L L O W");

    // =================================================================
    // AŞAMA 1 — ŞARJ: Dev mavi & kırmızı sarmallar birleşir
    // =================================================================
    var t = 0;
    function chargeLoop(ctx) {

        if (t === 0) {
            world.playSound("minecraft:entity.elder_guardian.curse", cx, cy, cz, VOL_AMB, 0.5);
            world.playSound("minecraft:block.portal.trigger",        cx, cy, cz, VOL_AMB, 0.7);
            world.playSound("projectjjk:magic", cx, cy, cz, 4.0, 1.0);
            world.playSound("projectjjk:clap",  cx, cy, cz, 4.0, 1.0); // Mavi
            world.playSound("projectjjk:clap2", cx, cy, cz, 4.0, 0.9); // Kırmızı
        }

        // ---------------- ATEŞLEME ----------------
        if (t >= CHARGE_TICKS) {
            player.sendTitleDurations(0, 25, 15);
            player.sendTitle("§5§lH O L L O W");
            player.sendSubtitle("§d§lP U R P L E");

            world.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, VOL_BIG, 0.7);
            world.playSound("projectjjk:aec_purple_mix", cx, cy, cz, VOL_BIG, 1.0); // Hollow Purple
            world.playSound("projectjjk:laser_blast",    cx, cy, cz, VOL_BIG, 1.0);
            world.playSound("projectjjk:deep_explosion",  cx, cy, cz, VOL_BIG, 0.9);

            drawSphere(cx, cy, cz, 5.0, morphGlow, 6, 0, 0, 0);
            blastDebris(ctx, cx, cy, cz, 40, 1.2, 16);
            shockwaveRing(ctx, cx, cy, cz, morphRing,   12.0, 10);
            shockwaveRing(ctx, cx, cy, cz, morphPurpur, 16.0, 14);

            spawnFx("hugeexplosion", cx, cy, cz,  12, 0.0, 0.0, 0.0, 0.1);
            spawnFx("largeexplode",  cx, cy, cz,  20, 2.0, 2.0, 2.0, 0.0);
            spawnFx("endRod",        cx, cy, cz, 150, 3.0, 3.0, 3.0, 0.6);
            spawnFx("dragonbreath",  cx, cy, cz, 200, 3.5, 3.5, 3.5, 0.06);

            ctx.scheduleScript(1, purpleLoop);
            return;
        }

        var angle    = t * 0.5;
        var progress = t / CHARGE_TICKS;
        var radius   = 8.0 * (1.0 - progress * 0.7); // DEV sarmal

        // === MAVİ SARMAL (custom tekstür orb, 3 strand) ===
        for (var sb = 0; sb < 3; sb++) {
            var offB = sb * (Math.PI * 2 / 3);
            var bxp = cx + Math.cos(angle + offB) * radius;
            var byp = cy + Math.sin(t * 0.25 + offB) * (radius * 0.4);
            var bzp = cz + Math.sin(angle + offB) * radius;
            orbSprite(morphBlue, bxp, byp, bzp, 3, angle * 57.3);
            spawnFx("portal", bxp, cy, bzp, 4, 0.1, 0.1, 0.1, 0.02);
        }

        // === KIRMIZI SARMAL (custom tekstür orb, 3 strand, zıt) ===
        for (var sr = 0; sr < 3; sr++) {
            var offR = sr * (Math.PI * 2 / 3) + Math.PI / 3;
            var rxp = cx + Math.cos(angle + offR) * radius;
            var ryp = cy - Math.sin(t * 0.25 + offR) * (radius * 0.4);
            var rzp = cz + Math.sin(angle + offR) * radius;
            orbSprite(morphRed, rxp, ryp, rzp, 3, angle * 57.3);
            spawnFx("reddust", rxp, cy, rzp, 6, 0.1, 0.1, 0.1, 0.0);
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
            orbSprite(morphPurple, cx, cy, cz, 2, t * 18);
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
            world.playSound("projectjjk:chime", cx, cy, cz, VOL_AMB, pitch);
            player.playStaticSound("minecraft:block.beacon.ambient", 0.8, pitch);
        }

        t++;
        ctx.scheduleScript(1, chargeLoop);
    }

    // =================================================================
    // AŞAMA 2 — DEV MOR KÜRE: ilerler, deler, HER 20 BLOKTA PATLAR
    // =================================================================
    var pt  = 0;
    var px  = cx, py  = cy, pz  = cz;
    var lpx = cx, lpy = cy, lpz = cz;
    var nextExplodeDist = EXPLODE_EVERY;

    function purpleLoop(ctx) {
        lpx = px; lpy = py; lpz = pz;
        px += lookX * FLIGHT_SPEED;
        py += lookY * FLIGHT_SPEED;
        pz += lookZ * FLIGHT_SPEED;
        var dist = pt * FLIGHT_SPEED;

        // === BİNA BOYUTU ÇOK KATMANLI KÜRE ===
        drawSphere(px, py, pz, ORB_RADIUS,       morphPurpur, 3,  pt * 0.25,  pt * 30,  pt * 20); // dış mor kabuk
        drawSphere(px, py, pz, ORB_RADIUS * 0.6, morphCore,   3, -pt * 0.3,  -pt * 25,  pt * 15); // orta obsidyen
        drawSphere(px, py, pz, ORB_RADIUS * 0.3, morphGlow,   2,  pt * 0.5,   pt * 70, -pt * 45); // parlak çekirdek

        // === İKONİK CUSTOM-TEKSTÜR ORB (çapraz billboard, merkez) ===
        orbSprite(morphPurple, px, py, pz, 3,  pt * 20);
        orbSprite(morphPurple, px, py, pz, 3, -pt * 14);

        // === DÖNEN DIŞ HALKALAR ===
        ringMorphs(px, py, pz, ORB_RADIUS + 1.5, morphRing,    3,  pt * 0.28, 18);
        ringMorphs(px, py, pz, ORB_RADIUS + 3.0, morphDiamond, 2, -pt * 0.2,  14);

        // === İZ (trail) ===
        for (var tr = 1; tr <= 6; tr++) {
            var f = tr / 6.0;
            var trx = lpx + (px - lpx) * f;
            var tryy = lpy + (py - lpy) * f;
            var trz = lpz + (pz - lpz) * f;
            spawnFx("portal",       trx, tryy, trz, 35, 1.5, 1.5, 1.5, 0.4);
            spawnFx("dragonbreath", trx, tryy, trz, 30, 1.2, 1.2, 1.2, 0.05);
        }

        // === PARTİKÜL TAŞMASI ===
        spawnFx("dragonbreath", px, py, pz, 160, 3.0, 3.0, 3.0, 0.05);
        spawnFx("witchMagic",   px, py, pz,  90, 4.0, 4.0, 4.0, 0.08);
        spawnFx("portal",       px, py, pz, 110, 2.5, 2.5, 2.5, 0.4);
        spawnFx("largesmoke",   px, py, pz,  45, 2.5, 2.5, 2.5, 0.04);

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
        if (pt % 2 === 0) world.playSound("projectjjk:whoosh_vortex", px, py, pz, VOL_AMB * 1.5, 0.8);

        // === SON: trail bitti → fade + iyileşme ===
        if (dist >= MAX_DIST) {
            world.playSound("minecraft:entity.enderman.teleport", px, py, pz, VOL_BIG, 0.1);
            world.playSound("projectjjk:implode",                 px, py, pz, VOL_BIG, 1.0);
            spawnFx("largesmoke", px, py, pz, 200, 4.0, 4.0, 4.0, 0.08);
            spawnFx("endRod",     px, py, pz, 100, 2.0, 2.0, 2.0, 0.7);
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

// =====================================================================
//             DOMAIN EXPANSION — MURYŌKU KŪSHO (無量空処)
//   "Unlimited Void" — Gojo'nun alanı. Oyuncunun etrafında sonsuz
//   boşluk küresi açılır; içine giren tüm canlılar sonsuz bilgiyle
//   ezilir: hareket edemez, görüş kaybeder, sürekli hasar alır.
//   Yayıcı (caster) alanın merkezinde dokunulmazdır.
// =====================================================================
function cast_domain(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onCooldown(p, "domain")) return;
    setCooldown(p, "domain");

    var world = c.getWorld();
    var pPos  = p.getPosition();

    // Alan sabit bir noktaya kurulur (oyuncu hareket etse de alan kalır)
    var cx = pPos.x;
    var cz = pPos.z;
    var cy = pPos.y + 1.2;     // küre merkezi

    var maxR      = 9.0;
    var expandDur = 18;        // açılış (tick)
    var sustain   = 120;       // 6 saniye sabit
    var killR     = maxR;      // etki yarıçapı

    // Potion efektleri (sadece living base'lere uygulanır)
    var slow    = mappet.getPotion("slowness");
    var blind   = mappet.getPotion("blindness");
    var nausea  = mappet.getPotion("nausea");
    var weak    = mappet.getPotion("weakness");
    var fatigue = mappet.getPotion("mining_fatigue");

    // Domain morphu (kapanış şok halkası için)
    var lanM  = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');
    var basis = lookBasis({ x: 0, y: 1, z: 0 }); // yatay halkalar için

    p.sendTitleDurations(8, 40, 20);
    p.sendTitle("§5§lDOMAIN EXPANSION");
    p.sendSubtitle("§d§l無量空処  §8Unlimited Void");

    world.playSound("minecraft:entity.wither.spawn",          cx, cy, cz, 4.0, 0.4);
    world.playSound("minecraft:block.portal.trigger",         cx, cy, cz, 3.0, 0.5);
    world.playSound("minecraft:entity.elder_guardian.curse",  cx, cy, cz, 1.2, 0.6);

    var t = 0;
    function domainLoop(ctx) {
        var w      = ctx.getWorld();
        var caster = ctx.getPlayer();

        // ---- Açılış fazı: küre büyür ----
        if (t < expandDur) {
            var R = maxR * (t / expandDur);
            domeShell(w, "endRod",  cx, cy, cz, R, 7, t * 0.25);
            domeShell(w, "portal",  cx, cy, cz, R, 6, -t * 0.20);
            flatRing(w, "enchantmenttable", cx, pPos.y + 0.1, cz, R, 24, t * 0.3);
            if (t % 3 === 0) {
                w.playSound("minecraft:block.portal.ambient", cx, cy, cz, 2.0, 0.4 + (t / expandDur));
            }
            t++;
            ctx.scheduleScript(1, domainLoop);
            return;
        }

        var st = t - expandDur;

        // ---- Bitiş: alan çöker ----
        if (st >= sustain) {
            w.playSound("minecraft:entity.enderdragon.growl",    cx, cy, cz, 4.0, 0.6);
            w.playSound("minecraft:entity.generic.explode",      cx, cy, cz, 3.0, 0.5);
            spawnFx(w, "hugeexplosion", cx, cy, cz, 6, 0, 0, 0, 0.1);
            spawnFx(w, "largesmoke",    cx, cy, cz, 160, 3, 3, 3, 0.1);
            for (var r = 1; r <= 3; r++) {
                shockRing(w, basis, cx, pPos.y + 0.1, cz, maxR * (r / 3), lanM, 6, r);
            }
            return;
        }

        // ---- Sürdürme fazı: sonsuz boşluk ----
        var twist = st * 0.12;
        domeShell(w, "endRod", cx, cy, cz, maxR, 7, twist);
        if (st % 2 === 0) domeShell(w, "portal",        cx, cy, cz, maxR, 6, -twist);
        if (st % 3 === 0) domeShell(w, "enchantmenttable", cx, cy, cz, maxR * 0.96, 5, twist * 1.4);

        // Zemin halkaları (nabız gibi)
        flatRing(w, "endRod",  cx, pPos.y + 0.05, cz, maxR,        28, twist);
        flatRing(w, "portal",  cx, pPos.y + 0.05, cz, maxR * 0.6,  18, -twist);

        // Yıldız tozu (boşluk hissi)
        spawnFx(w, "endRod",     cx, cy, cz, 6, maxR * 0.6, maxR * 0.5, maxR * 0.6, 0.0);
        spawnFx(w, "witchMagic", cx, cy, cz, 8, maxR * 0.5, maxR * 0.5, maxR * 0.5, 0.0);

        if (st % 20 === 0) {
            w.playSound("minecraft:block.portal.ambient",       cx, cy, cz, 1.6, 0.4);
            w.playSound("minecraft:entity.elder_guardian.ambient_land", cx, cy, cz, 0.8, 0.5);
        }

        // ---- İçindeki canlıları "sonsuz bilgi" ile dondur ----
        var entities = w.getEntities(cx, cy, cz, killR);
        for (var i = 0; i < entities.size(); i++) {
            var e = entities.get(i);
            if (e.isSame(caster)) continue;
            if (!e.isLivingBase()) continue;

            // Dondur — hareketi sıfırla
            e.setMotion(0, -0.04, 0);
            e.setFallDistance(0);

            // Duyusal aşırı yük
            if (slow)    e.applyPotion(slow,    30, 250, false);
            if (blind)   e.applyPotion(blind,   30, 1,   false);
            if (nausea)  e.applyPotion(nausea,  30, 1,   true);
            if (weak)    e.applyPotion(weak,    30, 250, false);
            if (fatigue) e.applyPotion(fatigue, 30, 250, false);

            // "Bilgi seli" partikülleri
            var ep = e.getPosition();
            spawnFx(w, "enchantmenttable", ep.x, ep.y + e.getHeight() * 0.5, ep.z, 12, 0.6, 0.9, 0.6, 1.2);
            spawnFx(w, "portal",           ep.x, ep.y + e.getHeight() * 0.5, ep.z, 8,  0.3, 0.6, 0.3, 0.2);

            // Periyodik zihinsel hasar
            if (st % 10 === 0) {
                e.damage(4);
                w.playSound("minecraft:entity.elder_guardian.curse", ep.x, ep.y, ep.z, 0.5, 1.4);
            }
        }

        // Caster merkez aurası
        spawnFx(w, "endRod", cx, pPos.y + 1, cz, 3, 0.3, 0.6, 0.3, 0.02);

        t++;
        ctx.scheduleScript(1, domainLoop);
    }
    c.scheduleScript(1, domainLoop);
}

// =====================================================================
//                       INFINITY — TOGGLE
//   Açık olduğu sürece oyuncuya tüm hasarı bloklar.
//   Vanilla resistance amp=5 (1.12.2: %100 azaltma) sürekli yenilenir.
//   Hafif ambient partikül + ses.
// =====================================================================
function toggle_infinity(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onCooldown(p, "infinity")) return;
    setCooldown(p, "infinity");

    var st = p.getStates();
    var on = st.getNumber("gojo_infinity") > 0;

    if (on) {
        st.setNumber("gojo_infinity", 0);
        st.setNumber("gojo_infinity_id", st.getNumber("gojo_infinity_id") + 1); // mevcut döngüyü ip iptal et
        p.executeCommand("effect @s resistance 0");
        p.sendTitleDurations(1, 18, 6);
        p.sendTitle("§7§lINFINITY");
        p.sendSubtitle("§c§lOFF");
        c.getWorld().playSound("minecraft:block.beacon.deactivate",
            p.getPosition().x, p.getPosition().y, p.getPosition().z, 1.2, 1.0);
        return;
    }

    // Aç
    var newId = st.getNumber("gojo_infinity_id") + 1;
    st.setNumber("gojo_infinity",    1);
    st.setNumber("gojo_infinity_id", newId);

    p.sendTitleDurations(1, 22, 8);
    p.sendTitle("§b§lINFINITY");
    p.sendSubtitle("§a§lON");

    var w = c.getWorld();
    var pp = p.getPosition();
    w.playSound("minecraft:block.beacon.activate", pp.x, pp.y, pp.z, 1.5, 1.3);
    w.playSound("minecraft:entity.elder_guardian.curse", pp.x, pp.y, pp.z, 0.6, 1.8);
    spawnFx(w, "endRod", pp.x, pp.y + 1, pp.z, 80, 0.6, 1.0, 0.6, 0.2);

    // Sürekli yenilenen döngü — her saniye resistance + parçacık
    var infId = newId;
    function infLoop(ctx) {
        var pl = ctx.getPlayer();
        if (!pl) return;
        var s = pl.getStates();
        if (s.getNumber("gojo_infinity") <= 0)          return;
        if (s.getNumber("gojo_infinity_id") !== infId)  return; // yeni döngü başlatıldı

        pl.executeCommand("effect @s resistance 3 5 true");
        var pos = pl.getPosition();
        var ww  = ctx.getWorld();
        spawnFx(ww, "endRod",     pos.x, pos.y + 1, pos.z, 4, 0.5, 0.9, 0.5, 0.01);
        spawnFx(ww, "enchantmenttable", pos.x, pos.y + 1, pos.z, 6, 0.5, 0.9, 0.5, 0.6);
        if ((ctx.getServer() && ctx.getServer().getTotalTime ? ctx.getServer().getTotalTime() : 0) % 40 === 0) {
            ww.playSound("minecraft:block.beacon.ambient", pos.x, pos.y, pos.z, 0.4, 1.6);
        }

        ctx.scheduleScript(20, infLoop); // her 1 saniye
    }
    c.scheduleScript(1, infLoop);
}

