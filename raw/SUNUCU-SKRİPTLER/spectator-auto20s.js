// =====================================================================
//  KAYBOL — Spectator timer (Mappet 1.12.2)
// =====================================================================
//  Sag tik        : Ayar menusunu ac (sure sec + basla)
//  Egilerek sag tik: Kaydet edilmis sure ile direk tetikle
//
//  KURULUM:
//    • Bu dosyayi "spectator_timer" adiyla kaydet
//    • Custom Item -> "On Right Click" -> Script: spectator_timer, Entry: main
// =====================================================================

var SCRIPT_ID   = "spectator-auto20s";
var MIN_DUR     = 5;
var MAX_DUR     = 120;
var DEFAULT_DUR = 20;

// =====================================================================
//  YARDIMCILAR
// =====================================================================
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    var type = mappet.getParticleType(name);
    if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
}

function getSavedDur(p) {
    var d = p.getStates().getNumber("spec_duration");
    return (d < MIN_DUR) ? DEFAULT_DUR : d;
}

function durLabel(d) {
    return "§f§l" + d + " §8saniye";
}

// =====================================================================
//  ENTRY
// =====================================================================
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    // Egilerek sag tik = UI ac (sure ayarla)
    if (p.isSneaking()) {
        openUI(c, p);
        return;
    }

    // Normal sag tik = kayitli sure ile direk baslat
    beginEffect(c, p, getSavedDur(p));
}

// =====================================================================
//  UI — AYAR MENUSU
// =====================================================================
function openUI(c, p) {
    var dur = getSavedDur(p);

    var ui = mappet.createUI(c, "uiHandler").background();

    // Baslik
    ui.label("§8§l◆ §f§lKAYBOL §8§l◆")
        .rx(0.5).y(18).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xffffff);

    ui.label("§7Spectator modunda kalmak istedigin sure:")
        .rx(0.5).y(36).w(240).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x888888);

    // Sure gostergesi
    ui.label(durLabel(dur)).id("dur_label")
        .rx(0.5).y(58).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xffffff);

    // Ayar butonlari — 4 adet, ortalanmis
    // bw=46 gap=5 => toplam=46*4+5*3=199 => sol offset = -99.5
    var bw = 46; var bh = 22; var gap = 5;
    var left = -99;

    ui.button("§c§l-10").id("m10")
        .rx(0.5, left).y(82).wh(bw, bh).anchorX(0)
        .background(0x1a0000)
        .tooltip("§c-10 saniye");

    ui.button("§e§l-1").id("m1")
        .rx(0.5, left + (bw + gap)).y(82).wh(bw, bh).anchorX(0)
        .background(0x1a1a00)
        .tooltip("§e-1 saniye");

    ui.button("§a§l+1").id("p1")
        .rx(0.5, left + (bw + gap) * 2).y(82).wh(bw, bh).anchorX(0)
        .background(0x001a00)
        .tooltip("§a+1 saniye");

    ui.button("§2§l+10").id("p10")
        .rx(0.5, left + (bw + gap) * 3).y(82).wh(bw, bh).anchorX(0)
        .background(0x001500)
        .tooltip("§2+10 saniye");

    // Basla butonu
    ui.button("§0§l✦ §f§lKAYBOL §0§l✦").id("start")
        .rx(0.5).y(118).wh(200, 28).anchorX(0.5)
        .background(0x080808)
        .tooltip("§7Spectator moduna gec!");

    // Kapat
    ui.icon("close").id("close").rx(1, -26).y(6).wh(20, 20);

    p.openUI(ui);
}

// =====================================================================
//  UI HANDLER
// =====================================================================
function uiHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "start") {
        var dur = getSavedDur(p);
        p.closeUI();
        beginEffect(c, p, dur);
        return;
    }

    // Sure ayarla
    var dur = getSavedDur(p);
    if      (last === "m10") dur -= 10;
    else if (last === "m1")  dur -= 1;
    else if (last === "p1")  dur += 1;
    else if (last === "p10") dur += 10;

    if (dur < MIN_DUR) dur = MIN_DUR;
    if (dur > MAX_DUR) dur = MAX_DUR;
    p.getStates().setNumber("spec_duration", dur);

    var lbl = ctx.get("dur_label");
    if (lbl) lbl.label(durLabel(dur));
}

// =====================================================================
//  EFEKT — KAYBOL
// =====================================================================
function beginEffect(c, p, dur) {
    var st = p.getStates();
    st.setNumber("spec_timer_active", 1);

    var w    = c.getWorld();
    var pos  = p.getPosition();
    var cx   = pos.x;
    var cy   = pos.y + 1;
    var cz   = pos.z;
    var name = p.getName();

    // Spectator'a gec — setGameMode yetki kontrolu yapmaz
    p.setGameMode(3);

    // Baslik
    p.sendTitleDurations(5, 55, 10);
    p.sendTitle("§8§l✦ §f§lKAYBOLDUN §8§l✦");

    // Ses — sadece bu oyuncuya
    p.playStaticSound("minecraft:entity.wither.spawn", 3.0, 0.5);
    p.playStaticSound("minecraft:entity.wither.shoot", 2.5, 0.4);

    // ENTRANCE — siyah spiral
    for (var s = 0; s < 8; s++) {
        var off = (s / 8) * Math.PI * 2;
        for (var ti = 0; ti < 15; ti++) {
            var prog = ti / 15;
            var rad  = 4.0 * (1 - prog * 0.6);
            var a    = ti * 0.25 + off;
            spawnFx(w, "largesmoke",
                cx + Math.cos(a) * rad,
                cy + Math.sin(ti * 0.15 + off) * 1.5,
                cz + Math.sin(a) * rad,
                2, 0.08, 0.08, 0.08, 0.02);
            spawnFx(w, "dragonbreath",
                cx + Math.cos(a) * rad,
                cy + Math.sin(ti * 0.15 + off) * 1.5,
                cz + Math.sin(a) * rad,
                1, 0.1, 0.1, 0.1, 0.01);
        }
    }
    for (var u = 0; u < 12; u++) {
        var ua = Math.random() * Math.PI * 2;
        var ur = Math.random() * 3.0;
        spawnFx(w, "largesmoke",
            cx + Math.cos(ua) * ur, cy - 0.8, cz + Math.sin(ua) * ur,
            4, 0.0, 1.0, 0.0, 0.15);
        spawnFx(w, "dragonbreath",
            cx + Math.cos(ua) * ur, cy, cz + Math.sin(ua) * ur,
            2, 0.15, 0.15, 0.15, 0.08);
    }
    spawnFx(w, "dragonbreath", cx, cy, cz, 20, 0.5, 0.5, 0.5, 0.08);
    spawnFx(w, "largesmoke",   cx, cy + 0.5, cz, 10, 0.4, 0.4, 0.4, 0.05);

    // Geri sayim loop
    var remaining = dur;
    function tick(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;

        if (remaining <= 0) {
            // SURVIVAL'A DON
            var pe  = pp.getPosition();
            var pex = pe.x, pey = pe.y + 1, pez = pe.z;
            var ww  = ctx.getWorld();

            pp.setGameMode(0);

            pp.sendTitleDurations(5, 55, 10);
            pp.sendTitle("§7§l⬡ §f§lGERI DONDUN §7§l⬡");

            pp.playStaticSound("minecraft:entity.lightning.thunder", 2.5, 0.6);
            pp.playStaticSound("minecraft:entity.endermen.teleport", 2.0, 1.2);

            // EXIT effect
            for (var ei = 0; ei < 25; ei++) {
                var ea  = Math.random() * Math.PI * 2;
                var er  = Math.random() * 4.0;
                var eex = pex + Math.cos(ea) * er;
                var eez = pez + Math.sin(ea) * er;
                var eey = pey + Math.random() * 3;
                spawnFx(ww, "largesmoke",   eex, eey, eez, 3, 0.3, 0.4, 0.3, 0.12);
                spawnFx(ww, "dragonbreath", eex, eey, eez, 2, 0.2, 0.2, 0.2, 0.10);
            }
            spawnFx(ww, "largesmoke", pex, pey, pez, 20, 0.5, 0.5, 0.5, 0.1);

            pp.getStates().setNumber("spec_timer_active", 0);
            return;
        }

        // ACTIONBAR — birkac yontem dene
        var barText = (remaining <= 5)
            ? "§c§l" + remaining + " §7sn"
            : "§f§l" + remaining + " §7sn";

        try       { pp.sendStatusMessage(barText, true); }
        catch (e) { try { pp.sendActionBar(barText); } catch (e2) {} }

        // Son 5 saniyede ses — sadece bu oyuncuya
        if (remaining <= 5) {
            pp.playStaticSound("minecraft:block.note.bass", 1.5, 0.8);
        }

        remaining--;
        ctx.scheduleScript(20, tick);
    }
    c.scheduleScript(20, tick);
}
