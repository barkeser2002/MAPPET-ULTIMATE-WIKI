// Kisil Telekinezi - Mappet 1.12.2 / Nashorn
// Direct execute: this script -> main
// Click trigger: Scripted item interact/attack -> this script -> click
//
// Kullanim:
//   main   baktigin oyuncuyu tutar
//   click/use/interact/rightClick  tuttugun oyuncuyu firlatir

var OWNER = "Si0n";
var OWNER_ALIASES = ["Si0n"];

var STATE_KEY = "kisil_telekinezi_state_v1";
var LOOP_INTERVAL = 1;
var RESTORE_INTERVAL = 10;

var LOOK_RANGE = 28.0;
var HOLD_DISTANCE = 5.2;
var HOLD_SIDE_SWAY = 0.12;
var HOLD_HEIGHT = 1.15;
var THROW_DISTANCE = 72.0;
var THROW_TICKS = 34;
var RESTORE_TICKS = 1200; // 1 dakika
var HOLD_BREAKS_PER_TICK = 10;
var THROW_BREAKS_PER_TICK = 54;

var SOUND_START = "minecraft:entity.evocation_illager.prepare_attack";
var SOUND_HOLD = "minecraft:block.enchantment_table.use";
var SOUND_BREAK = "minecraft:block.stone.break";
var SOUND_THROW = "minecraft:entity.evocation_illager.cast_spell";
var SOUND_RELEASE = "minecraft:entity.endermen.teleport";
var SOUND_RESTORE = "minecraft:block.portal.travel";

var PROTECTED_BLOCKS = {
    "minecraft:air": true,
    "minecraft:bedrock": true,
    "minecraft:barrier": true,
    "mappet:trigger": true,
    "mappet:region": true
};

function defaultState() {
    return {
        active: false,
        mode: "idle",
        owner: OWNER,
        target: "",
        tick: 0,
        throwTick: 0,
        throwTotal: THROW_TICKS,
        startX: 0,
        startY: 0,
        startZ: 0,
        lastX: 0,
        lastY: 0,
        lastZ: 0,
        dirX: 0,
        dirY: 0,
        dirZ: 0,
        broken: {},
        restores: []
    };
}

function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    try {
        var s = JSON.parse(String(raw));
        if (!s.mode) s.mode = "idle";
        if (!s.owner) s.owner = OWNER;
        if (!s.target) s.target = "";
        if (!s.broken) s.broken = {};
        if (!s.restores) s.restores = [];
        if (!s.tick) s.tick = 0;
        if (!s.throwTick) s.throwTick = 0;
        if (!s.throwTotal) s.throwTotal = THROW_TICKS;
        if (!isFiniteNumber(s.lastX)) s.lastX = s.startX || 0;
        if (!isFiniteNumber(s.lastY)) s.lastY = s.startY || 0;
        if (!isFiniteNumber(s.lastZ)) s.lastZ = s.startZ || 0;
        return s;
    } catch (e) {
        return defaultState();
    }
}

function saveState(s) {
    mappet.set(STATE_KEY, JSON.stringify(s));
}

function main(c) {
    var p = getPlayer(c);
    if (!p || !p.isPlayer()) return;

    var raw = readCommandText(c);
    var parsed = parseCommand(raw);
    if (raw.length > 0 && !parsed) return;

    if (!isOwner(p)) {
        p.send("\u00a7c[Kisil] Bu sistemi sadece " + OWNER + " kullanabilir.");
        return;
    }

    try {
        handleCommand(c, p, parsed ? parsed.args : "");
    } catch (err) {
        p.send("\u00a7c[Kisil] Hata: " + err);
    }
}

function click(c) {
    var p = getPlayer(c);
    var s = loadState();

    if (!p || !p.isPlayer()) p = findPlayer(c, s.owner);
    if (!p || !p.isPlayer() || !isOwner(p)) return;

    if (!s.active || s.mode !== "hold") return;

    try {
        throwHeld(c, p, s);
        try { c.cancel(); } catch (e) {}
    } catch (err) {
        p.send("\u00a7c[Kisil] Click hatasi: " + err);
    }
}

function use(c) {
    click(c);
}

function interact(c) {
    click(c);
}

function interactAir(c) {
    click(c);
}

function interactBlock(c) {
    click(c);
}

function rightClick(c) {
    click(c);
}

function leftClick(c) {
    click(c);
}

function attack(c) {
    click(c);
}

function handleCommand(c, p, args) {
    var text = normalize(args);

    if (text === "defol" || text === "at" || text === "firlat" || text === "fırlat") {
        var throwState = loadState();
        if (!throwState.active || throwState.mode !== "hold") {
            p.send("\u00a7e[Kisil] Once bir oyuncuyu tutmalisin.");
            return;
        }
        throwHeld(c, p, throwState);
        return;
    }

    if (text === "birak" || text === "bırak" || text === "sal" || text === "dur") {
        releaseOnly(c, p, false);
        return;
    }

    if (text === "reset" || text === "temiz") {
        releaseOnly(c, p, true);
        return;
    }

    var target = getLookPlayer(p, LOOK_RANGE);
    if (!target) {
        p.send("\u00a7e[Kisil] Bir oyuncuya bakip Kisil yaz.");
        return;
    }

    if (uuidOf(target) === uuidOf(p)) {
        p.send("\u00a7e[Kisil] Kendini tutmaya calisma knk.");
        return;
    }

    startHold(c, p, target);
}

function startHold(c, owner, target) {
    var old = loadState();
    if (old.active) {
        var oldTarget = findEntityByUuid(c, old.target);
        if (oldTarget) unlockHard(oldTarget);
    }

    var w = c.getWorld();
    var pos = target.getPosition();
    var s = defaultState();
    s.active = true;
    s.mode = "hold";
    s.owner = owner.getName();
    s.target = uuidOf(target);
    s.tick = 0;
    s.broken = old.broken || {};
    s.restores = old.restores || [];

    lockHard(target, pos.x, pos.y, pos.z);
    noMotion(target);

    fx(w, "portal", pos.x, pos.y + 1.0, pos.z, 42, 0.35, 0.65, 0.35, 0.08);
    fx(w, "spellWitch", pos.x, pos.y + 1.0, pos.z, 30, 0.28, 0.45, 0.28, 0.035);
    w.playSound(SOUND_START, pos.x, pos.y + 1.0, pos.z, 1.1, 0.75);
    w.playSound(SOUND_HOLD, pos.x, pos.y + 1.0, pos.z, 0.8, 1.35);

    saveState(s);
    owner.send("\u00a7d[Kisil] \u00a7f" + target.getName() + " \u00a77telekineziye alindi. Click veya \u00a7fDefol \u00a77ile firlat.");
    c.scheduleScript("kisilLoop", LOOP_INTERVAL);
}

function kisilLoop(c) {
    var s = loadState();
    var w = c.getWorld();
    var changed = restoreDue(w, s, false);

    if (!s.active) {
        if (s.restores.length > 0) {
            saveState(s);
            c.scheduleScript("kisilLoop", RESTORE_INTERVAL);
        } else if (changed) {
            saveState(s);
        }
        return;
    }

    var owner = findPlayer(c, s.owner);
    var target = findEntityByUuid(c, s.target);
    if (!owner || !target) {
        s.active = false;
        s.mode = "idle";
        saveState(s);
        if (s.restores.length > 0) c.scheduleScript("kisilLoop", RESTORE_INTERVAL);
        return;
    }

    if (s.mode === "throw") {
        tickThrow(c, w, owner, target, s);
    } else {
        tickHold(c, w, owner, target, s);
    }

    saveState(s);
    c.scheduleScript("kisilLoop", LOOP_INTERVAL);
}

function tickHold(c, w, owner, target, s) {
    s.tick++;
    var hp = holdPoint(owner, s.tick);

    breakBodyBlocks(w, s, hp.x, hp.y, hp.z, HOLD_BREAKS_PER_TICK);
    target.setPosition(hp.x, hp.y, hp.z);
    lockHard(target, hp.x, hp.y, hp.z);
    noMotion(target);

    if (s.tick % 4 === 0) {
        targetAuraFx(w, hp.x, hp.y, hp.z, s.tick);
    }

    if (s.tick % 20 === 0) {
        w.playSound(SOUND_HOLD, hp.x, hp.y + 1.0, hp.z, 0.25, 1.55);
    }
}

function throwHeld(c, owner, s) {
    var target = findEntityByUuid(c, s.target);
    if (!target) {
        owner.send("\u00a7e[Kisil] Hedef bulunamadi.");
        s.active = false;
        s.mode = "idle";
        saveState(s);
        return;
    }

    var pos = target.getPosition();
    var dir = owner.getLook();
    var len = Math.sqrt(dir.x * dir.x + dir.y * dir.y + dir.z * dir.z);
    if (len < 0.01) len = 1.0;

    s.mode = "throw";
    s.throwTick = 0;
    s.throwTotal = THROW_TICKS;
    s.startX = pos.x;
    s.startY = pos.y;
    s.startZ = pos.z;
    s.lastX = pos.x;
    s.lastY = pos.y;
    s.lastZ = pos.z;
    s.dirX = dir.x / len;
    s.dirY = Math.max(-0.15, Math.min(0.28, dir.y / len + 0.06));
    s.dirZ = dir.z / len;

    var w = c.getWorld();
    fx(w, "explode", pos.x, pos.y + 1.0, pos.z, 18, 0.32, 0.35, 0.32, 0.08);
    fx(w, "critMagic", pos.x, pos.y + 1.0, pos.z, 28, 0.28, 0.38, 0.28, 0.07);
    w.playSound(SOUND_THROW, pos.x, pos.y + 1.0, pos.z, 1.5, 0.92);

    saveState(s);
    c.scheduleScript("kisilLoop", LOOP_INTERVAL);
}

function tickThrow(c, w, owner, target, s) {
    s.throwTick++;

    var t = s.throwTick / s.throwTotal;
    if (t > 1) t = 1;

    var ease = 1 - Math.pow(1 - t, 1.55);
    var x = s.startX + s.dirX * THROW_DISTANCE * ease;
    var y = s.startY + s.dirY * THROW_DISTANCE * ease + Math.sin(t * Math.PI) * 1.1;
    var z = s.startZ + s.dirZ * THROW_DISTANCE * ease;

    breakThrowPath(w, s, s.lastX, s.lastY, s.lastZ, x, y, z);
    s.lastX = x;
    s.lastY = y;
    s.lastZ = z;
    target.setPosition(x, y, z);
    lockHard(target, x, y, z);
    noMotion(target);

    fx(w, "smokeLarge", x, y + 0.8, z, 7, 0.18, 0.25, 0.18, 0.03);
    fx(w, "critMagic", x, y + 0.9, z, 8, 0.16, 0.20, 0.16, 0.035);

    if (s.throwTick % 3 === 0) {
        w.playSound(SOUND_BREAK, x, y + 0.8, z, 0.45, 0.7 + Math.random() * 0.35);
    }

    if (s.throwTick >= s.throwTotal) {
        unlockHard(target);
        try {
            target.setMotion(s.dirX * 1.35, Math.max(0.22, s.dirY * 0.9), s.dirZ * 1.35);
        } catch (e) {}

        s.active = false;
        s.mode = "idle";
        s.target = "";
        w.playSound(SOUND_RELEASE, x, y + 1.0, z, 1.0, 0.65);
        fx(w, "portal", x, y + 1.0, z, 28, 0.30, 0.42, 0.30, 0.08);
    }
}

function releaseOnly(c, p, forceRestore) {
    var s = loadState();
    var target = findEntityByUuid(c, s.target);
    if (target) unlockHard(target);

    s.active = false;
    s.mode = "idle";
    s.target = "";

    if (forceRestore) {
        restoreDue(c.getWorld(), s, true);
        p.send("\u00a7a[Kisil] Reset: hedef salindi, bloklar geri koyuldu.");
    } else {
        p.send("\u00a7a[Kisil] Hedef salindi. Kirilan bloklar 1 dakika icinde duzelecek.");
    }

    saveState(s);
    if (s.restores.length > 0) c.scheduleScript("kisilLoop", RESTORE_INTERVAL);
}

function breakThrowPath(w, s, sx, sy, sz, ex, ey, ez) {
    if (!isFiniteNumber(sx) || !isFiniteNumber(sy) || !isFiniteNumber(sz)) {
        sx = ex;
        sy = ey;
        sz = ez;
    }

    var dx = ex - sx;
    var dy = ey - sy;
    var dz = ez - sz;
    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var steps = Math.max(1, Math.ceil(dist / 0.85));
    var budget = THROW_BREAKS_PER_TICK;

    for (var i = 1; i <= steps && budget > 0; i++) {
        var t = i / steps;
        budget -= breakBodyBlocks(w, s, sx + dx * t, sy + dy * t, sz + dz * t, budget);
    }
}

function breakBodyBlocks(w, s, cx, cy, cz, maxBreaks) {
    var count = 0;
    var bx = Math.floor(cx);
    var by = Math.floor(cy);
    var bz = Math.floor(cz);
    if (!maxBreaks || maxBreaks < 1) maxBreaks = HOLD_BREAKS_PER_TICK;

    for (var y = by; y <= by + 2; y++) {
        for (var x = bx - 1; x <= bx + 1; x++) {
            for (var z = bz - 1; z <= bz + 1; z++) {
                if (count >= maxBreaks) return count;

                if (breakOneBlock(w, s, x, y, z)) count++;
            }
        }
    }

    return count;
}

function breakOneBlock(w, s, x, y, z) {
    var key = blockKey(x, y, z);
    if (s.broken[key]) return false;

    var state;
    try { state = w.getBlock(x, y, z); } catch (e1) { return false; }
    if (!state || state.isAir()) return false;

    var id = blockId(state);
    if (PROTECTED_BLOCKS[id]) return false;

    var meta = 0;
    try { meta = Number(state.getMeta()); } catch (e2) {}

    var tile = "";
    try {
        if (w.hasTileEntity(x, y, z)) {
            var te = w.getTileEntity(x, y, z);
            if (te) tile = String(te.getData());
        }
    } catch (e3) {}

    s.broken[key] = true;
    s.restores.push({
        x: x,
        y: y,
        z: z,
        id: id,
        meta: meta,
        tile: tile,
        at: safeWorldTime(w) + RESTORE_TICKS
    });

    try {
        w.setBlock(mappet.createBlockState("minecraft:air", 0), x, y, z);
    } catch (e4) {
        try { w.removeBlock(x, y, z); } catch (e5) {}
    }

    fx(w, "smokeLarge", x + 0.5, y + 0.5, z + 0.5, 7, 0.20, 0.20, 0.20, 0.025);
    fx(w, "critMagic", x + 0.5, y + 0.5, z + 0.5, 5, 0.16, 0.16, 0.16, 0.035);
    fx(w, "explode", x + 0.5, y + 0.5, z + 0.5, 1, 0.04, 0.04, 0.04, 0.02);
    w.playSound(SOUND_BREAK, x + 0.5, y + 0.5, z + 0.5, 0.35, 0.75 + Math.random() * 0.25);
    return true;
}

function restoreDue(w, s, force) {
    var now = safeWorldTime(w);
    var kept = [];
    var changed = false;

    for (var i = 0; i < s.restores.length; i++) {
        var b = s.restores[i];
        if (!force && Number(b.at) > now) {
            kept.push(b);
            continue;
        }

        var state = mappet.createBlockState(String(b.id), Number(b.meta || 0));
        try {
            if (b.tile && String(b.tile).length > 0) {
                w.setTileEntity(b.x, b.y, b.z, state, mappet.createCompound(String(b.tile)));
            } else {
                w.setBlock(state, b.x, b.y, b.z);
            }
        } catch (e1) {
            try { w.setBlock(state, b.x, b.y, b.z); } catch (e2) {}
        }

        delete s.broken[blockKey(b.x, b.y, b.z)];
        if (i % 4 === 0) {
            fx(w, "spellWitch", b.x + 0.5, b.y + 0.5, b.z + 0.5, 6, 0.18, 0.18, 0.18, 0.02);
            w.playSound(SOUND_RESTORE, b.x + 0.5, b.y + 0.5, b.z + 0.5, 0.22, 1.8);
        }
        changed = true;
    }

    s.restores = kept;
    return changed;
}

function holdPoint(owner, tick) {
    var pos = owner.getPosition();
    var look = owner.getLook();
    var len = Math.sqrt(look.x * look.x + look.y * look.y + look.z * look.z);
    if (len < 0.01) len = 1.0;

    var lx = look.x / len;
    var ly = look.y / len;
    var lz = look.z / len;
    var sway = Math.sin(tick * 0.12) * HOLD_SIDE_SWAY;

    return {
        x: pos.x + lx * HOLD_DISTANCE + (-lz) * sway,
        y: pos.y + HOLD_HEIGHT + ly * 2.1 + Math.sin(tick * 0.09) * 0.10,
        z: pos.z + lz * HOLD_DISTANCE + lx * sway
    };
}

function beamFx(w, owner, tx, ty, tz) {
    var pos = owner.getPosition();
    var sx = pos.x;
    var sy = pos.y + 1.45;
    var sz = pos.z;

    for (var i = 1; i <= 5; i++) {
        var t = i / 6.0;
        fx(w, "portal", sx + (tx - sx) * t, sy + (ty - sy) * t, sz + (tz - sz) * t, 2, 0.02, 0.02, 0.02, 0.025);
    }
}

function targetAuraFx(w, x, y, z, tick) {
    var spin = tick * 0.22;

    for (var i = 0; i < 4; i++) {
        var a = spin + i * Math.PI * 0.5;
        var px = x + Math.cos(a) * 0.58;
        var py = y + 0.65 + Math.sin(spin + i) * 0.24;
        var pz = z + Math.sin(a) * 0.58;
        fx(w, "spellWitch", px, py, pz, 1, 0.015, 0.015, 0.015, 0.01);
    }

    fx(w, "critMagic", x, y + 1.0, z, 3, 0.18, 0.38, 0.18, 0.012);
}

function getLookPlayer(p, range) {
    try {
        var rt = p.rayTrace(range);
        if (!rt || !rt.isEntity()) return null;
        var e = rt.getEntity();
        if (!e || !e.isPlayer || !e.isPlayer()) return null;
        return e;
    } catch (e1) {
        return null;
    }
}

function getPlayer(c) {
    try {
        var s = c.getSubject();
        if (s && s.isPlayer()) return s;
    } catch (e1) {}

    try {
        var p = c.getPlayer();
        if (p && p.isPlayer()) return p;
    } catch (e2) {}

    return null;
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

function findPlayer(c, name) {
    try {
        var direct = c.getServer().getPlayer(name);
        if (direct) return direct;
    } catch (e1) {}

    var players = getPlayers(c);
    var needle = lower(name);
    for (var i = 0; i < players.length; i++) {
        if (lower(players[i].getName()) === needle) return players[i];
    }

    return null;
}

function findEntityByUuid(c, uuid) {
    if (!uuid) return null;

    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        if (uuidOf(players[i]) === String(uuid)) return players[i];
    }

    return null;
}

function readCommandText(c) {
    var keys = ["message", "command", "raw", "text"];
    for (var i = 0; i < keys.length; i++) {
        try {
            var value = c.getValue(keys[i]);
            if (value !== null && value !== undefined && String(value).length > 0) return String(value);
        } catch (e) {}
    }

    try {
        var event = c.getValue("event");
        if (event && event.getMessage) {
            var msg = event.getMessage();
            if (msg !== null && msg !== undefined && String(msg).length > 0) return String(msg);
        }
    } catch (e2) {}

    return "";
}

function parseCommand(raw) {
    var s = trim(raw);
    if (s.length === 0) return null;

    var lowerRaw = normalize(s);
    var kisilAt = lowerRaw.indexOf("kisil");
    if (kisilAt > 0) s = trim(s.substring(kisilAt));
    var defolAt = lowerRaw.indexOf("defol");
    if (defolAt > 0) s = trim(s.substring(defolAt));

    if (s.charAt(0) === "/" || s.charAt(0) === "!") s = trim(s.substring(1));

    var space = s.indexOf(" ");
    var token = space < 0 ? s : s.substring(0, space);
    var args = space < 0 ? "" : trim(s.substring(space + 1));
    var cmd = normalize(token);

    if (cmd === "defol") {
        return { cmd: "defol", args: "defol" };
    }

    if (cmd === "kisil" || cmd === "kısıl" || cmd === "kisiltelekinezi") {
        return { cmd: "kisil", args: args };
    }

    return null;
}

function isOwner(p) {
    if (!p) return false;
    var name = lower(p.getName());
    if (name === lower(OWNER)) return true;

    for (var i = 0; i < OWNER_ALIASES.length; i++) {
        if (name === lower(OWNER_ALIASES[i])) return true;
    }

    return false;
}

function lockHard(e, x, y, z) {
    try { e.lockPosition(x, y, z); } catch (err) {}
}

function unlockHard(e) {
    try { e.unlockPosition(); } catch (err) {}
    try { e.setMotion(0, 0, 0); } catch (err2) {}
}

function noMotion(e) {
    try { e.setMotion(0, 0, 0); } catch (err) {}
}

function fx(w, name, x, y, z, count, dx, dy, dz, speed) {
    try {
        var t = mappet.getParticleType(name);
        if (t) w.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
    } catch (e) {}
}

function blockId(state) {
    try { return String(state.getBlockId()); } catch (e1) {}
    try { return String(state.getBlock().getRegistryName()); } catch (e2) {}
    return "";
}

function safeWorldTime(w) {
    try { return Number(w.getTotalTime()); } catch (e) { return Date.now() / 50; }
}

function isFiniteNumber(n) {
    n = Number(n);
    return isFinite(n);
}

function blockKey(x, y, z) {
    return String(x) + "," + String(y) + "," + String(z);
}

function uuidOf(e) {
    try { return String(e.getUniqueId()); } catch (err) { return ""; }
}

function normalize(s) {
    return lower(trim(s))
        .replace(/\u0131/g, "i")
        .replace(/\u0130/g, "i")
        .replace(/\u015f/g, "s")
        .replace(/\u015e/g, "s")
        .replace(/\u00e7/g, "c")
        .replace(/\u00c7/g, "c")
        .replace(/\u011f/g, "g")
        .replace(/\u011e/g, "g")
        .replace(/\u00fc/g, "u")
        .replace(/\u00dc/g, "u")
        .replace(/\u00f6/g, "o")
        .replace(/\u00d6/g, "o");
}

function trim(s) {
    return String(s || "").replace(/^\s+|\s+$/g, "");
}

function lower(s) {
    return String(s || "").toLowerCase();
}