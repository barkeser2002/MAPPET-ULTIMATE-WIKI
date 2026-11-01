// Lal1.sk -> Mappet 1.12.2 / Nashorn conversion
// Main entry: main
// Useful direct entries: start, kur, kaldir, yok, allbreak, cek, degistir, coz
//
// Notes:
// - Original Skript commands are converted to callable Mappet functions + UI.
// - The continuous Skript "every tick" sections are handled by lalLoop().
// - Morph hooks are preserved through "mp event trigger <player> Lal2/Lal1".

var OWNER = "Si0n";
var TRAP_RANGE = 5.0;
var ANNOUNCE_RANGE = 10.0;
var STATE_KEY = "lal_mappet_state_v1";
var RUN_KEY = "lal_mappet_run_v1";

function defaultState() {
    return {
        traps: [],
        locked: {},
        vanish: {},
        tick: 0,
        ring: 0
    };
}

function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();
    try {
        var s = JSON.parse(String(raw));
        if (!s.traps) s.traps = [];
        if (!s.locked) s.locked = {};
        if (!s.vanish) s.vanish = {};
        if (!s.tick) s.tick = 0;
        if (!s.ring) s.ring = 0;
        return s;
    } catch (e) {
        return defaultState();
    }
}

function saveState(s) {
    mappet.set(STATE_KEY, JSON.stringify(s));
}

function main(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) {
        if (p) p.send("\u00a7cBu menu sadece " + OWNER + " tarafindan kullanilabilir.");
        return;
    }

    startLoop(c);
    openMainMenu(c, p);
}

function start(c) {
    var p = c.getSubject();
    if (p && !isOwnerPlayer(p)) {
        p.send("\u00a7cBu komut sadece " + OWNER + " tarafindan kullanilabilir.");
        return;
    }

    startLoop(c);
    if (p) p.send("\u00a77Lal sistemi aktif.");
}

function openMainMenu(c, p) {
    var s = loadState();
    var lockedNames = getLockedNames(c, s);

    var ui = mappet.createUI(c, "handler").background();
    var root = ui.getCurrent();
    root.rxy(0.5, 0.5).wh(320, 235).anchor(0.5, 0.5);

    ui.graphics().rect(0, 0, 320, 235, 0xDD09090D).rxy(0, 0).wh(320, 235).anchor(0, 0);
    ui.graphics().rect(0, 0, 320, 24, 0xEE171018).rxy(0, 0).wh(320, 24).anchor(0, 0);
    ui.graphics().rect(0, 0, 320, 1, 0xFFEEEEEE).rxy(0, 0).wh(320, 1).anchor(0, 0).y(24);

    ui.label("\u00a7f\u00a7lLal \u00a78- \u00a77Sessiz Kapan")
        .x(10).y(6).wh(250, 12).anchor(0, 0).labelAnchor(0, 0.5);

    ui.icon("close").id("close").x(294).y(3).wh(18, 18).anchor(0, 0);

    ui.button("\u00a7fTuzak Kur").id("kur").x(12).y(34).wh(88, 20).anchor(0, 0)
        .tooltip("Baktigin blogun ustune kapan kurar.", 1);
    ui.button("\u00a7fTuzak Kaldir").id("kaldir").x(112).y(34).wh(88, 20).anchor(0, 0)
        .tooltip("Baktigin blogun kapanini kaldirir.", 1);
    ui.button("\u00a7fYok Ol / Don").id("yok").x(212).y(34).wh(96, 20).anchor(0, 0)
        .tooltip("Gorunmezlik + Lal2/Lal1 morph eventleri.", 1);

    ui.button("\u00a7cTum Tuzaklari Sil").id("allbreak").x(12).y(60).wh(142, 18).anchor(0, 0);
    ui.button("\u00a77Yenile").id("refresh").x(166).y(60).wh(66, 18).anchor(0, 0);
    ui.button("\u00a78Loop Baslat").id("start").x(242).y(60).wh(66, 18).anchor(0, 0);

    ui.label("\u00a77Yakalananlar")
        .x(12).y(90).wh(130, 12).anchor(0, 0).labelAnchor(0, 0.5);

    if (lockedNames.length === 0) {
        ui.label("\u00a78Yakalanan yok.")
            .x(12).y(112).wh(220, 12).anchor(0, 0).labelAnchor(0, 0.5);
    } else {
        for (var i = 0; i < lockedNames.length && i < 8; i++) {
            var name = lockedNames[i];
            ui.button("\u00a7f" + name).id("victim_" + name)
                .x(12 + (i % 2) * 150).y(108 + Math.floor(i / 2) * 24)
                .wh(138, 20).anchor(0, 0);
        }
    }

    ui.label("\u00a78Tuzak: " + s.traps.length + "  |  Kilit: " + lockedNames.length)
        .x(12).y(218).wh(260, 12).anchor(0, 0).labelAnchor(0, 0.5);

    p.openUI(ui, true);
}

function openTargetMenu(c, p, targetName) {
    p.getStates().setString("lal_ui_target", targetName);

    var ui = mappet.createUI(c, "handler").background();
    var root = ui.getCurrent();
    root.rxy(0.5, 0.5).wh(260, 160).anchor(0.5, 0.5);

    ui.graphics().rect(0, 0, 260, 160, 0xDD09090D).rxy(0, 0).wh(260, 160).anchor(0, 0);
    ui.label("\u00a7f\u00a7l" + targetName).rx(0.5).y(16).w(220).anchorX(0.5).labelAnchor(0.5, 0.5);

    ui.button("\u00a7fYanima Cek").id("pull").rx(0.5).y(44).wh(210, 22).anchorX(0.5);
    ui.button("\u00a7fYer Degistir").id("swap").rx(0.5).y(72).wh(210, 22).anchorX(0.5);
    ui.button("\u00a7fSerbest Birak").id("free").rx(0.5).y(100).wh(210, 22).anchorX(0.5);
    ui.button("\u00a78Geri").id("back").rx(0.5).y(128).wh(100, 18).anchorX(0.5);

    p.openUI(ui, true);
}

function handler(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;

    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = String(ctx.getLast());

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "refresh" || last === "back") {
        openMainMenu(c, p);
        return;
    }

    if (last === "start") {
        startLoop(c);
        p.send("\u00a77Lal loop yenilendi.");
        openMainMenu(c, p);
        return;
    }

    if (last === "kur") {
        kur(c);
        openMainMenu(c, p);
        return;
    }

    if (last === "kaldir") {
        kaldir(c);
        openMainMenu(c, p);
        return;
    }

    if (last === "yok") {
        yok(c);
        openMainMenu(c, p);
        return;
    }

    if (last === "allbreak") {
        allbreak(c);
        openMainMenu(c, p);
        return;
    }

    if (startsWith(last, "victim_")) {
        openTargetMenu(c, p, last.substring(7));
        return;
    }

    var target = p.getStates().getString("lal_ui_target");
    if (!target) {
        p.send("\u00a7cHedef yok.");
        return;
    }

    if (last === "pull") {
        pullByName(c, p, target);
        openMainMenu(c, p);
    } else if (last === "swap") {
        swapByName(c, p, target);
        openMainMenu(c, p);
    } else if (last === "free") {
        unlockByName(c, p, target);
        openMainMenu(c, p);
    }
}

function kur(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;

    startLoop(c);

    var hit = getLookBlock(p, TRAP_RANGE);
    if (!hit) {
        p.send("\u00a7cBaktigin yerde uygun blok yok.");
        return;
    }

    var s = loadState();
    if (findTrapIndex(s, hit.dim, hit.x, hit.y, hit.z) >= 0) {
        p.send("\u00a7eBu blokta zaten tuzak var.");
        return;
    }

    s.traps.push({
        dim: hit.dim,
        x: hit.x,
        y: hit.y,
        z: hit.z,
        publicUntil: nowMs() + 5000
    });
    saveState(s);

    announceTrap(c, hit.x + 0.5, hit.y + 0.65, hit.z + 0.5);
    p.send("\u00a77Tuzak baktigin blogun ustune kuruldu.");
}

function kaldir(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;

    var hit = getLookBlock(p, TRAP_RANGE + 1);
    if (!hit) {
        p.send("\u00a7cBaktigin yerde blok yok.");
        return;
    }

    var s = loadState();
    var idx = findTrapIndex(s, hit.dim, hit.x, hit.y, hit.z);
    if (idx < 0) {
        p.send("\u00a7eBaktigin blokta tuzak yok.");
        return;
    }

    s.traps.splice(idx, 1);
    saveState(s);
    removeSound(c, hit.x + 0.5, hit.y + 0.65, hit.z + 0.5);
    p.send("\u00a77Baktigin tuzak kaldirildi.");
}

function allbreak(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;

    var s = loadState();
    var count = s.traps.length;
    s.traps = [];
    saveState(s);

    var pos = p.getPosition();
    removeSound(c, pos.x, pos.y + 1, pos.z);
    p.send("\u00a77" + count + " aktif tuzak devre disi birakildi.");
}

function yok(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;

    var s = loadState();
    var uuid = uuidOf(p);
    var pos = p.getPosition();

    if (s.vanish[uuid]) {
        delete s.vanish[uuid];
        saveState(s);
        c.executeCommand("effect " + p.getName() + " minecraft:invisibility 0");
        c.executeCommand("mp event trigger " + p.getName() + " Lal1");
        appearEffect(c, p);
        p.send("\u00a77Geri gorundun.");
        return;
    }

    vanishEffect(c, p);
    s.vanish[uuid] = true;
    saveState(s);
    c.executeCommand("effect " + p.getName() + " minecraft:invisibility 999999 0 true");
    c.executeCommand("mp event trigger " + p.getName() + " Lal2");
    c.getWorld().playSound("entity.endermen.teleport", pos.x, pos.y, pos.z, 0.8, 1.45);
    p.send("\u00a77Yok oldun.");
}

function cek(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;
    var target = getLookPlayer(p, 32);
    if (!target) {
        p.send("\u00a7cCekecegin oyuncuya bak veya menuyu kullan.");
        return;
    }
    pullByName(c, p, target.getName());
}

function degistir(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;
    var target = getLookPlayer(p, 32);
    if (!target) {
        p.send("\u00a7cYer degistirecegin oyuncuya bak veya menuyu kullan.");
        return;
    }
    swapByName(c, p, target.getName());
}

function coz(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;
    var target = getLookPlayer(p, 32);
    if (!target) {
        p.send("\u00a7cCozulecek oyuncuya bak veya menuyu kullan.");
        return;
    }
    unlockByName(c, p, target.getName());
}

function pullByName(c, owner, targetName) {
    var target = c.getServer().getPlayer(targetName);
    if (!target) {
        owner.send("\u00a7cOyuncu online degil: " + targetName);
        return;
    }

    var s = loadState();
    var uuid = uuidOf(target);
    if (!s.locked[uuid]) {
        owner.send("\u00a7eBu oyuncu tuzakta degil.");
        return;
    }

    var from = target.getPosition();
    var dest = owner.getPosition();
    blinkEffect(c, from.x, from.y + 1, from.z);

    s.locked[uuid] = locOf(owner);
    saveState(s);

    unlockPosition(target);
    target.setPosition(dest.x, dest.y, dest.z);
    lockPosition(target, dest.x, dest.y, dest.z);

    blinkEffect(c, dest.x, dest.y + 1, dest.z);
    owner.send("\u00a77" + target.getName() + " yanina cekildi.");
}

function swapByName(c, owner, targetName) {
    var target = c.getServer().getPlayer(targetName);
    if (!target) {
        owner.send("\u00a7cOyuncu online degil: " + targetName);
        return;
    }
    if (target.isSame(owner)) {
        owner.send("\u00a7eKendinle yer degistiremezsin.");
        return;
    }

    var op = owner.getPosition();
    var tp = target.getPosition();
    blinkEffect(c, op.x, op.y + 1, op.z);
    blinkEffect(c, tp.x, tp.y + 1, tp.z);

    owner.setPosition(tp.x, tp.y, tp.z);
    target.setPosition(op.x, op.y, op.z);

    var s = loadState();
    var uuid = uuidOf(target);
    if (s.locked[uuid]) {
        s.locked[uuid] = { dim: getDim(owner), x: op.x, y: op.y, z: op.z };
        saveState(s);
        unlockPosition(target);
        lockPosition(target, op.x, op.y, op.z);
    }

    blinkEffect(c, tp.x, tp.y + 1, tp.z);
    blinkEffect(c, op.x, op.y + 1, op.z);
    owner.send("\u00a77" + target.getName() + " ile yer degistirdin.");
}

function unlockByName(c, owner, targetName) {
    var target = c.getServer().getPlayer(targetName);
    if (!target) {
        owner.send("\u00a7cOyuncu online degil: " + targetName);
        return;
    }

    var s = loadState();
    var uuid = uuidOf(target);
    if (!s.locked[uuid]) {
        owner.send("\u00a7eBu oyuncu tuzakta degil.");
        return;
    }

    delete s.locked[uuid];
    saveState(s);
    unlockPosition(target);
    var pos = target.getPosition();
    removeSound(c, pos.x, pos.y + 1, pos.z);
    owner.send("\u00a77" + target.getName() + " serbest birakildi.");
    target.send("\u00a77Lal kapanindan serbest birakildin.");
}

function lalLoop(c) {
    var runId = Number(c.getValue("lal_run_id"));
    if (Number(mappet.get(RUN_KEY)) !== runId) return;

    var s = loadState();
    s.tick++;
    if (s.tick > 1000000) s.tick = 0;

    keepLockedPlayers(c, s);

    if (s.tick % 2 === 0) {
        renderTraps(c, s);
        checkTrapCatches(c, s);
    }

    if (s.tick % 3 === 0) {
        s.ring++;
        if (s.ring > 8) s.ring = 1;
        renderLockedRings(c, s);
    }

    saveState(s);
    c.scheduleScript("lalLoop", 1);
}

function startLoop(c) {
    var runId = nowMs();
    mappet.set(RUN_KEY, runId);
    c.setValue("lal_run_id", runId);
    c.scheduleScript("lalLoop", 1);
}

function keepLockedPlayers(c, s) {
    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        var loc = s.locked[uuidOf(p)];
        if (!loc) continue;
        if (getDim(p) !== loc.dim) continue;

        lockPosition(p, loc.x, loc.y, loc.z);
        var pos = p.getPosition();
        var dx = pos.x - loc.x;
        var dy = pos.y - loc.y;
        var dz = pos.z - loc.z;
        if (dx * dx + dy * dy + dz * dz > 0.05) {
            p.setPosition(loc.x, loc.y, loc.z);
        }
    }
}

function renderTraps(c, s) {
    var w = c.getWorld();
    var tnow = nowMs();
    for (var i = 0; i < s.traps.length; i++) {
        var tr = s.traps[i];
        var x = tr.x + 0.5;
        var y = tr.y + 0.65;
        var z = tr.z + 0.5;

        var publicFx = tr.publicUntil && tnow < tr.publicUntil;
        var pts = [
            [x + 0.28, y, z],
            [x - 0.28, y, z],
            [x, y, z + 0.28],
            [x, y, z - 0.28],
            [x, y + 0.05, z]
        ];

        for (var p = 0; p < pts.length; p++) {
            if (publicFx) {
                fx(w, "fireworksSpark", pts[p][0], pts[p][1], pts[p][2], 1, 0, 0, 0, 0);
            } else {
                c.executeCommand("particle fireworksSpark " + fmt(pts[p][0]) + " " + fmt(pts[p][1]) + " " + fmt(pts[p][2]) + " 0 0 0 0 1 force " + OWNER);
            }
        }
    }
}

function checkTrapCatches(c, s) {
    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (isOwnerPlayer(p)) continue;
        var uuid = uuidOf(p);
        if (s.locked[uuid]) continue;

        var pos = p.getPosition();
        var bx = Math.floor(pos.x);
        var by = Math.floor(pos.y - 0.15);
        var bz = Math.floor(pos.z);
        var idx = findTrapIndex(s, getDim(p), bx, by, bz);
        if (idx < 0) continue;

        var tr = s.traps[idx];
        s.traps.splice(idx, 1);
        s.locked[uuid] = locOf(p);
        saveState(s);

        caughtSound(c, pos.x, pos.y + 1, pos.z);
        trapCommand(c, p);
        lockPosition(p, pos.x, pos.y, pos.z);
        p.send("\u00a78<\u00a7fLal\u00a78> \u00a77Kapan kapandi.");
    }
}

function renderLockedRings(c, s) {
    var w = c.getWorld();
    var players = getPlayers(c);
    var offsets = [
        [0.46, 0, -0.46, 0],
        [0.32, 0.32, -0.32, -0.32],
        [0, 0.46, 0, -0.46],
        [-0.32, 0.32, 0.32, -0.32],
        [-0.46, 0, 0.46, 0],
        [-0.32, -0.32, 0.32, 0.32],
        [0, -0.46, 0, 0.46],
        [0.32, -0.32, -0.32, 0.32]
    ];
    var off = offsets[Math.max(0, Math.min(7, s.ring - 1))];

    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (!s.locked[uuidOf(p)]) continue;

        var pos = p.getPosition();
        var y = pos.y + 1.0;
        fx(w, "fireworksSpark", pos.x + off[0], y, pos.z + off[1], 1, 0, 0, 0, 0);
        fx(w, "fireworksSpark", pos.x + off[2], y, pos.z + off[3], 1, 0, 0, 0, 0);
    }
}

function announceTrap(c, x, y, z) {
    var msgs = [
        "\u00a78<\u00a7fLal\u00a78> \u00a77Kapan Kuruldu.",
        "\u00a78<\u00a7fLal\u00a78> \u00a77Tuzak Aktiflestirildi.",
        "\u00a78<\u00a7fLal\u00a78> \u00a77Sessiz Kapan Hazir.",
        "\u00a78<\u00a7fLal\u00a78> \u00a77Gizli Tuzak Yerlesti.",
        "\u00a78<\u00a7fLal\u00a78> \u00a77Av Alani Isaretlendi."
    ];
    var msg = msgs[Math.floor(Math.random() * msgs.length)];
    sendNearby(c, x, y, z, ANNOUNCE_RANGE, msg);

    var w = c.getWorld();
    w.playSound("block.tripwire.attach", x, y, z, 0.9, 1.4);
    w.playSound("entity.experience_orb.pickup", x, y, z, 0.45, 0.8);
    w.playSound("block.note.harp", x, y, z, 0.45, 1.8);
    fx(w, "fireworksSpark", x, y, z, 18, 0.35, 0.2, 0.35, 0.02);
}

function removeSound(c, x, y, z) {
    var w = c.getWorld();
    w.playSound("block.note.bell", x, y, z, 0.45, 1.2);
    w.playSound("entity.item.pickup", x, y, z, 0.5, 1.7);
    fx(w, "happyVillager", x, y, z, 12, 0.3, 0.25, 0.3, 0.02);
}

function caughtSound(c, x, y, z) {
    var w = c.getWorld();
    w.playSound("block.anvil.land", x, y, z, 0.85, 0.65);
    w.playSound("entity.illusion_illager.cast_spell", x, y, z, 1.1, 0.9);
    fx(w, "largeexplode", x, y, z, 1, 0.2, 0.2, 0.2, 0.01);
    fx(w, "witchMagic", x, y, z, 50, 0.6, 0.7, 0.6, 0.08);
}

function blinkEffect(c, x, y, z) {
    var w = c.getWorld();
    w.playSound("entity.witch.ambient", x, y, z, 0.75, 1.7);
    w.playSound("block.note.hat", x, y, z, 0.7, 1.9);
    w.playSound("block.note.pling", x, y, z, 0.7, 0.9);
    w.playSound("entity.endermen.teleport", x, y, z, 0.55, 1.45);
    fx(w, "witchMagic", x, y, z, 45, 0.55, 0.95, 0.55, 0.13);
    fx(w, "fireworksSpark", x, y, z, 38, 0.45, 0.85, 0.45, 0.05);
    fx(w, "magicCrit", x, y, z, 26, 0.4, 0.75, 0.4, 0.08);
}

function vanishEffect(c, p) {
    var pos = p.getPosition();
    var x = pos.x, y = pos.y + 0.9, z = pos.z;
    var w = c.getWorld();
    w.playSound("entity.witch.ambient", x, y, z, 0.85, 1.7);
    w.playSound("block.note.harp", x, y, z, 0.75, 0.7);
    w.playSound("entity.firework.launch", x, y, z, 0.65, 1.25);
    fx(w, "witchMagic", x, y, z, 55, 0.55, 0.95, 0.55, 0.12);
    fx(w, "fireworksSpark", x, y, z, 70, 0.75, 1.05, 0.75, 0.08);
    fx(w, "smoke", x, y, z, 22, 0.35, 0.45, 0.35, 0.02);
}

function appearEffect(c, p) {
    var pos = p.getPosition();
    var x = pos.x, y = pos.y + 0.9, z = pos.z;
    var w = c.getWorld();
    w.playSound("entity.firework.launch", x, y, z, 0.65, 1.55);
    w.playSound("block.note.harp", x, y, z, 0.85, 1.35);
    w.playSound("block.note.pling", x, y, z, 0.9, 1.9);
    fx(w, "fireworksSpark", x, y, z, 75, 0.65, 0.9, 0.65, 0.06);
    fx(w, "witchMagic", x, y, z, 35, 0.45, 0.85, 0.45, 0.12);
    fx(w, "cloud", x, y, z, 12, 0.18, 0.35, 0.18, 0.01);
}

function trapCommand(c, victim) {
    tellOwner(c, "\u00a7f" + victim.getName() + " \u00a77tuzaga yakalandi.");
    // Custom hook point if you want:
    // c.executeCommand("mp event trigger " + victim.getName() + " LalCaught");
}

function tellOwner(c, text) {
    var owner = c.getServer().getPlayer(OWNER);
    if (owner) owner.send(text);
}

function sendNearby(c, x, y, z, range, text) {
    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        var pos = p.getPosition();
        var dx = pos.x - x, dy = pos.y - y, dz = pos.z - z;
        if (dx * dx + dy * dy + dz * dz <= range * range) {
            p.send(text);
        }
    }
}

function getLockedNames(c, s) {
    var out = [];
    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (s.locked[uuidOf(p)]) out.push(p.getName());
    }
    return out;
}

function getLookPlayer(p, range) {
    var rt = p.rayTrace(range);
    if (!rt || !rt.isEntity()) return null;
    var e = rt.getEntity();
    if (!e || !e.isPlayer()) return null;
    return e;
}

function getLookBlock(p, range) {
    var rt = p.rayTrace(range);
    if (!rt || rt.isMissed()) return null;

    var hp = rt.getHitPosition();
    if (!hp) return null;

    var look = p.getLook();
    var x = Math.floor(hp.x - look.x * 0.05);
    var y = Math.floor(hp.y - look.y * 0.05);
    var z = Math.floor(hp.z - look.z * 0.05);
    return { dim: getDim(p), x: x, y: y, z: z };
}

function findTrapIndex(s, dim, x, y, z) {
    for (var i = 0; i < s.traps.length; i++) {
        var t = s.traps[i];
        if (t.dim === dim && t.x === x && t.y === y && t.z === z) return i;
    }
    return -1;
}

function getPlayers(c) {
    var out = [];
    try {
        var arr = c.getServer().getAllPlayers();
        if (arr && arr.length !== undefined) {
            for (var i = 0; i < arr.length; i++) out.push(arr[i]);
            return out;
        }
    } catch (e1) {}

    try {
        var list = c.getServer().getEntities("@a");
        for (var j = 0; j < list.size(); j++) out.push(list.get(j));
    } catch (e2) {}
    return out;
}

function locOf(p) {
    var pos = p.getPosition();
    return { dim: getDim(p), x: pos.x, y: pos.y, z: pos.z };
}

function uuidOf(p) {
    return String(p.getUniqueId());
}

function getDim(p) {
    try { return Number(p.getDimension()); } catch (e) { return 0; }
}

function isOwnerPlayer(p) {
    return p !== null && p !== undefined && p.isPlayer && p.isPlayer() && p.getName() === OWNER;
}

function lockPosition(p, x, y, z) {
    try { p.lockPosition(x, y, z); } catch (e) {}
}

function unlockPosition(p) {
    try { p.unlockPosition(); } catch (e) {}
}

function fx(w, name, x, y, z, count, dx, dy, dz, speed) {
    var t = mappet.getParticleType(name);
    if (t) w.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
}

function nowMs() {
    return Date.now();
}

function startsWith(s, p) {
    return String(s).lastIndexOf(p, 0) === 0;
}

function fmt(n) {
    return Number(n).toFixed(3);
}