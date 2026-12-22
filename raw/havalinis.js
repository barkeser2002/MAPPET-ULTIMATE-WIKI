function main(c)
{
    // Code...
    var s = c.getSubject();
}// ============================================================================
// GUA - TOPRAK BUKME  (Mappet 1.12.2 / Nashorn)  -- Skill / Custom Item trigger
// Tetiklendiginde (ayagin altinda blok varsa): 10 blok yaricapta 5 TNT gucunde
// patlama, zeminde sig yarik, tum canlilara 100 hasar, 10 sn sonra yarik kapanir.
// BU SCRİPTİ OYUNCUADI DIŞINDA BAŞKASI KULLANIRSA 1 GÜN RP YASAĞI
// Kurulum : Mappet > Scripts > "gua-toprakbukme" olarak kaydet.
// Calistir: Skill menu / custom item trigger -> Script: gua-toprakbukme, Function: main
//           Test: /mp script exec <oyuncu> gua-toprakbukme
// ============================================================================

var CFG = {
    RADIUS: 6,               // etki yaricapi (blok)
    TNT_POWER: 1.0,           // patlama gucu
    DAMAGE: 20.0,            // canlilara hasar
    RESTORE_TICKS: 200,       // 10 saniye = 200 tick
    CRACK_DEPTH_MAX: 1,       // yarigin merkezdeki derinligi
    CRACK_BRANCHES: 2,        // merkezden cikan catlak kolu sayisi
    COOLDOWN_TICKS: 60,       // oyuncu basina bekleme (3 sn), 0 = kapali
    HURT_CASTER: false,       // kullanan oyuncu da hasar alsin mi
    // Kirilmayacak bloklar
    UNBREAKABLE: ["minecraft:bedrock", "minecraft:barrier", "minecraft:end_portal_frame",
                  "minecraft:command_block", "minecraft:chain_command_block",
                  "minecraft:repeating_command_block", "minecraft:structure_block"]
};

// ---------------------------------------------------------------------------
function fx(world, name, x, y, z, n, dx, dy, dz, sp) {
    try {
        var t = mappet.getParticleType(name);
        if (t !== null) world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, sp);
    } catch (e) {}
}
function snd(world, ev, x, y, z, v, p) {
    try { world.playSound(ev, x, y, z, v, p); } catch (e) {}
}
function isBreakable(world, x, y, z) {
    var b = world.getBlock(x, y, z);
    if (b === null || b.isAir()) return null;
    var id = String(b.getBlockId());
    if (CFG.UNBREAKABLE.indexOf(id) >= 0) return null;
    if (id.indexOf("water") >= 0 || id.indexOf("lava") >= 0) return null;
    try { if (world.hasTileEntity(x, y, z)) return null; } catch (e) {} // sandik vb. dokunma
    return b;
}


// ---------------------------------------------------------------------------
// TRIGGER GIRISI (skill menu / custom item her tetiklediginde 1 kez calisir)
// ---------------------------------------------------------------------------
function main(c) {
    var p = c.getSubject();
    if (p === null || !p.isPlayer()) return;

    // Cooldown (oyuncu state'i, ms cinsinden)
    var now = new Date().getTime();
    try {
        var until = p.getStates().getNumber("gua_tb_cd");
        if (until > now) {
            p.sendActionBar("\u00a77Toprak B\u00fckme bekleme: " + Math.ceil((until - now) / 1000) + " sn");
            return;
        }
    } catch (e) {}

    var job = toprakBuk(c.getWorld(), p);
    if (job === null) return;

    try { p.getStates().setNumber("gua_tb_cd", now + CFG.COOLDOWN_TICKS * 50); } catch (e) {}

    c.setValue("gua_job", job);
    c.scheduleScript("guaRestore", CFG.RESTORE_TICKS);
}

function guaRestore(c) {
    var job = c.getValue("gua_job");
    if (job === null) return;
    restoreCrack(c.getWorld(), job);
    c.setValue("gua_job", null);
}

// ---------------------------------------------------------------------------
// TOPRAK BUKME ETKISI  -> geri yukleme isi dondurur (ya da null)
// ---------------------------------------------------------------------------
function toprakBuk(world, p) {
    var pos = p.getPosition();
    var cx = Math.floor(pos.x), cz = Math.floor(pos.z);
    var cy = Math.floor(pos.y - 0.05);           // ayagin altindaki blok

    var under = world.getBlock(cx, cy, cz);
    if (under === null || under.isAir() || !p.isOnGround()) {
        try { p.sendActionBar("\u00a7eBir blogun ustunde durmalisin!"); } catch (e) {}
        return null;
    }

    var saved = [];      // [x, y, z, idIndex, meta, ...]
    var ids = [];
    var done = {};
    var air = mappet.createBlockState("minecraft:air", 0);
    var R = CFG.RADIUS;

    function carve(x, z, depth) {
        var dx = x - cx, dz = z - cz;
        if (dx * dx + dz * dz > R * R) return;
        var top = null;
        for (var yy = cy + 2; yy >= cy - 2; yy--) {
            var b0 = world.getBlock(x, yy, z);
            var above = world.getBlock(x, yy + 1, z);
            if (b0 !== null && !b0.isAir() && (above === null || above.isAir())) { top = yy; break; }
        }
        if (top === null) return;
        for (var d = 0; d < depth; d++) {
            var y = top - d;
            var key = x + "," + y + "," + z;
            if (done[key]) continue;
            var b = isBreakable(world, x, y, z);
            if (b === null) break;
            var id = String(b.getBlockId());
            var idx = ids.indexOf(id);
            if (idx < 0) { ids.push(id); idx = ids.length - 1; }
            saved.push(x, y, z, idx, b.getMeta());
            done[key] = true;
            world.setBlock(air, x, y, z);
        }
    }

    // Merkez cukuru
    var D = CFG.CRACK_DEPTH_MAX;
    carve(cx, cz, D);
    carve(cx + 1, cz, D - 1); carve(cx - 1, cz, D - 1);
    carve(cx, cz + 1, D - 1); carve(cx, cz - 1, D - 1);

    // Zikzak catlak kollari
    var base = Math.random() * Math.PI * 2;
    for (var k = 0; k < CFG.CRACK_BRANCHES; k++) {
        var ang = base + k * (Math.PI * 2 / CFG.CRACK_BRANCHES) + (Math.random() - 0.5) * 0.6;
        var len = R * (0.7 + Math.random() * 0.3);
        for (var s = 1; s <= len; s += 0.5) {
            ang += (Math.random() - 0.5) * 0.35;
            var fx_ = cx + 0.5 + Math.cos(ang) * s;
            var fz_ = cz + 0.5 + Math.sin(ang) * s;
            var bx = Math.floor(fx_), bz = Math.floor(fz_);
            var t = s / len;
            var depth = Math.max(1, Math.round(D * (1 - t) + 0.4));
            carve(bx, bz, depth);
            if (t < 0.5 && Math.random() < 0.5) carve(bx + (Math.random() < 0.5 ? 1 : -1), bz, Math.max(1, depth - 1));
            if (Math.random() < 0.06 && t < 0.8) {
                var sa = ang + (Math.random() < 0.5 ? 1 : -1) * (0.7 + Math.random() * 0.5);
                for (var q = 1; q <= 3; q++) carve(Math.floor(fx_ + Math.cos(sa) * q), Math.floor(fz_ + Math.sin(sa) * q), 1);
            }
        }
    }

    // Patlama (arazi bozmaz; yarik bizim, boylece tamamen geri yuklenir)
    var hpBefore = -1;
    if (!CFG.HURT_CASTER) { try { hpBefore = p.getHp(); } catch (e) {} }
    try { world.explode(cx + 0.5, cy + 1, cz + 0.5, CFG.TNT_POWER, false, false); }
    catch (e) { try { world.explode(cx + 0.5, cy + 1, cz + 0.5, CFG.TNT_POWER); } catch (e2) {} }
    if (hpBefore > 0) { try { p.setHp(hpBefore); } catch (e) {} }

    // 100 hasar
    var hit = 0;
    try {
        var list = world.getEntities(cx + 0.5, cy + 1, cz + 0.5, R);
        for (var i = 0; i < list.size(); i++) {
            var e = list.get(i);
            if (e === null || !e.isLivingBase()) continue;
            if (!CFG.HURT_CASTER && e.isSame(p)) continue;
            try { e.damage(CFG.DAMAGE); hit++; } catch (er) {}
            try { e.addMotion(0, 0.6, 0); } catch (er2) {}
        }
    } catch (e) {}

    snd(world, "minecraft:entity.generic.explode", cx, cy, cz, 4.0, 0.6);
    snd(world, "minecraft:block.gravel.break", cx, cy, cz, 3.0, 0.5);
    snd(world, "gravitygun:phys.superphys_launch", cx, cy, cz, 2.0, 0.8);
    fx(world, "explosion_huge", cx + 0.5, cy + 1, cz + 0.5, 3, 2, 0.5, 2, 0);
    fx(world, "smoke_large", cx + 0.5, cy + 1, cz + 0.5, 150, R * 0.5, 0.6, R * 0.5, 0.05);
    fx(world, "cloud", cx + 0.5, cy + 1, cz + 0.5, 80, R * 0.6, 0.3, R * 0.6, 0.08);
    try {
        p.sendTitleDurations(5, 30, 10);
        p.sendTitle("\u00a76\u00a7lTOPRAK B\u00dcKME");
        p.sendSubtitle("\u00a77" + hit + " canl\u0131 vuruldu \u2022 " + (saved.length / 5) + " blok yar\u0131ld\u0131");
    } catch (e) {}

    return { world: world, saved: saved, ids: ids, cx: cx, cy: cy, cz: cz, due: 0 };
}

// ---------------------------------------------------------------------------
function restoreCrack(world, job) {
    var saved = job.saved, ids = job.ids, cx = job.cx, cy = job.cy, cz = job.cz;
    var cache = {};
    for (var i = 0; i < saved.length; i += 5) {
        var x = saved[i], y = saved[i + 1], z = saved[i + 2];
        var cur = world.getBlock(x, y, z);
        if (cur !== null && !cur.isAir()) continue;   // arada biri blok koyduysa ezme
        var key = saved[i + 3] + ":" + saved[i + 4];
        if (!cache[key]) cache[key] = mappet.createBlockState(ids[saved[i + 3]], saved[i + 4]);
        try { world.setBlock(cache[key], x, y, z); } catch (e) {}
    }
    // Yarikta kalan canlilari yukari it (bogulmasinlar)
    try {
        var list = world.getEntities(cx + 0.5, cy + 1, cz + 0.5, CFG.RADIUS + 1);
        for (var j = 0; j < list.size(); j++) {
            var e = list.get(j);
            if (e === null) continue;
            var ep = e.getPosition();
            var ex = Math.floor(ep.x), ey = Math.floor(ep.y), ez = Math.floor(ep.z);
            var guard = 0;
            while (guard < 6) {
                var b1 = world.getBlock(ex, ey, ez), b2 = world.getBlock(ex, ey + 1, ez);
                if ((b1 === null || b1.isAir()) && (b2 === null || b2.isAir())) break;
                ey++; guard++;
            }
            if (guard > 0) e.setPosition(ep.x, ey, ep.z);
        }
    } catch (e) {}
    snd(world, "minecraft:block.gravel.place", cx, cy, cz, 3.0, 0.7);
    fx(world, "cloud", cx + 0.5, cy + 1, cz + 0.5, 60, CFG.RADIUS * 0.5, 0.2, CFG.RADIUS * 0.5, 0.02);
}