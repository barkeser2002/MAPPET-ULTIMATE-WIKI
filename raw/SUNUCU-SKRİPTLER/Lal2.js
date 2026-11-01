// Kapla - Mappet 1.12.2 / Nashorn
// Chat trigger: message event -> this script -> main
//
// Komut:
//   Kapla
//   Kapla <block_id> [meta]
//   Kapla reset
// Ornek:
//   Kapla minecraft:stone
//   Kapla stone 1
//   Kapla biomesoplenty:mud

var OWNER = "Si0n";
var RADIUS = 40;
var SPREAD_TICKS = 200;       // 10 saniye
var HOLD_TICKS = 3600;        // 3 dakika
var HOLD_CHECK_INTERVAL = 10;
var RESTORE_INTERVAL = 1;
var STATE_KEY = "kapla_yayilim_running_v1";
var PHASE_KEY = "kapla_yayilim_phase_v1";
var PULL_KEY = "kapla_yayilim_pull_v1";

var SOUND_GROW = "minecraft:block.chorus_flower.grow";
var SOUND_PLACE = "minecraft:block.stone.place";
var SOUND_START = "minecraft:block.beacon.activate";
var SOUND_DONE = "minecraft:block.beacon.deactivate";
var SOUND_RESTORE = "minecraft:block.enchantment_table.use";
var SOUND_PULL = "minecraft:block.portal.travel";

function main(c) {
    var p = getPlayer(c);
    if (!p || !p.isPlayer()) return;

    var msg = "";
    try { msg = String(c.getValue("message") || ""); } catch (e) {}

    if (msg.length > 0 && !isKaplaCommand(msg)) return;
    try { if (msg.length > 0) c.cancel(); } catch (e1) {}

    if (lower(p.getName()) !== lower(OWNER)) {
        p.send("\u00a7cBu sistemi sadece " + OWNER + " kullanabilir.");
        return;
    }

    var text = trim(removeCommand(msg));
    if (text.length === 0) {
        openMenu(c, p);
        return;
    }

    if (lower(text) === "reset" || lower(text) === "temiz") {
        mappet.set(STATE_KEY, "0");
        mappet.set(PHASE_KEY, "idle");
        mappet.set(PULL_KEY, "0");
        p.send("\u00a7a[Kapla] Aktif yayilim loop'u durduruldu. Zaten degisen bloklar siradaki restore olmadan kalabilir.");
        return;
    }

    if (lower(text) === "menu" || lower(text) === "ayar") {
        openMenu(c, p);
        return;
    }

    if (lower(text) === "geri" || lower(text) === "cek" || lower(text) === "\u00e7ek" || lower(text) === "cekk" || lower(text) === "geri cek" || lower(text) === "geri \u00e7ek") {
        pullBackNow(c, p);
        return;
    }

    if (String(mappet.get(STATE_KEY)) === "1") {
        p.send("\u00a7c[Kapla] Zaten aktif bir yayilim var. Menuden Geri Cek yapabilir veya Kapla reset yazabilirsin.");
        return;
    }

    startFromText(c, p, text);
}

function openMenu(c, p) {
    var ui = mappet.createUI(c, "handler").background();
    var root = ui.getCurrent();
    root.rxy(0.5, 0.5).wh(390, 190).anchor(0.5, 0.5);

    var active = String(mappet.get(STATE_KEY)) === "1";
    var phase = String(mappet.get(PHASE_KEY) || "idle");
    var lastBlock = p.getStates().getString("kapla_last_block");
    var lastMeta = p.getStates().getString("kapla_last_meta");
    if (!lastBlock) lastBlock = "minecraft:stone";
    if (!lastMeta) lastMeta = "0";

    ui.graphics().rect(0, 0, 390, 190, 0xE0090A10).rxy(0, 0).wh(390, 190).anchor(0, 0);
    ui.graphics().rect(0, 0, 390, 30, 0xEE11131F).rxy(0, 0).wh(390, 30).anchor(0, 0);
    ui.graphics().rect(0, 0, 390, 1, 0xFF48D7FF).rxy(0, 0).wh(390, 1).y(30).anchor(0, 0);

    ui.label("\u00a7b\u00a7lKapla \u00a78- \u00a77block dalgasi")
        .x(12).y(9).wh(330, 12).anchor(0, 0).labelAnchor(0, 0.5);
    ui.icon("close").id("close").x(362).y(6).wh(18, 18).anchor(0, 0);

    ui.label("\u00a77Block id").x(14).y(46).wh(80, 12).anchor(0, 0);
    ui.textbox(lastBlock, 160).id("block").x(14).y(60).wh(250, 20).anchor(0, 0)
        .tooltip("Ornek: minecraft:stone veya biomesoplenty:mud", 1);

    ui.label("\u00a77Meta").x(276).y(46).wh(70, 12).anchor(0, 0);
    ui.textbox(lastMeta, 8).id("meta").x(276).y(60).wh(60, 20).anchor(0, 0)
        .tooltip("Genelde 0. Wool gibi bloklarda renk/metalar icin kullanilir.", 1);

    ui.button("\u00a7aYay").id("spread").x(14).y(96).wh(88, 24).anchor(0, 0);
    ui.button("\u00a7eGeri Cek").id("pull").x(112).y(96).wh(94, 24).anchor(0, 0);
    ui.button("\u00a7cReset").id("reset").x(216).y(96).wh(70, 24).anchor(0, 0);

    var status = active ? ("\u00a7eAktif \u00a78/ \u00a7f" + phase) : "\u00a7aHazir";
    ui.label("\u00a77Durum: " + status).x(14).y(138).wh(240, 12).anchor(0, 0);
    ui.label("\u00a78Yayilim 10 sn, normalde 3 dk sonra restore. Geri Cek aninda toplar.")
        .x(14).y(158).wh(360, 12).anchor(0, 0);

    p.openUI(ui, true);
}

function handler(c) {
    var p = getPlayer(c);
    if (!p || !p.isPlayer()) return;

    if (lower(p.getName()) !== lower(OWNER)) {
        p.closeUI();
        return;
    }

    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = String(ctx.getLast());
    var data = ctx.getData();

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "spread") {
        var blockId = trim(data.getString("block"));
        var meta = trim(data.getString("meta"));
        if (blockId.length === 0) {
        p.send("\u00a7c[Kapla] Block id gir. Ornek: minecraft:stone");
            openMenu(c, p);
            return;
        }
        if (meta.length === 0) meta = "0";

        p.getStates().setString("kapla_last_block", blockId);
        p.getStates().setString("kapla_last_meta", meta);
        startFromText(c, p, blockId + " " + meta);
        openMenu(c, p);
        return;
    }

    if (last === "pull") {
        pullBackNow(c, p);
        openMenu(c, p);
        return;
    }

    if (last === "reset") {
        mappet.set(STATE_KEY, "0");
        mappet.set(PHASE_KEY, "idle");
        mappet.set(PULL_KEY, "0");
        p.send("\u00a7a[Kapla] Sistem durduruldu.");
        openMenu(c, p);
        return;
    }
}

function startFromText(c, p, text) {
    if (String(mappet.get(STATE_KEY)) === "1") {
        p.send("\u00a7c[Kapla] Zaten aktif bir yayilim var. Geri Cek ile once toparla.");
        return;
    }

    var spec = parseBlockSpec(text);
    var target = mappet.createBlockState(spec.id, spec.meta);
    if (!target || target.isAir()) {
        p.send("\u00a7c[Kapla] Blok bulunamadi veya air secilemez: " + spec.id + " " + spec.meta);
        return;
    }

    p.getStates().setString("kapla_last_block", spec.id);
    p.getStates().setString("kapla_last_meta", String(spec.meta));

    startSpread(c, p, target, spec);
}

function startSpread(c, p, targetState, spec) {
    var world = c.getWorld();
    var pos = p.getPosition();
    var cx = Math.floor(pos.x);
    var cy = Math.floor(pos.y) - 1;
    var cz = Math.floor(pos.z);

    var buckets = [];
    for (var i = 0; i <= SPREAD_TICKS; i++) buckets.push([]);

    var idMap = {};
    var idList = [];
    var tileList = [];
    var changed = 0;
    var skippedAir = 0;
    var r2 = RADIUS * RADIUS;

    for (var dx = -RADIUS; dx <= RADIUS; dx++) {
        for (var dy = -RADIUS; dy <= RADIUS; dy++) {
            for (var dz = -RADIUS; dz <= RADIUS; dz++) {
                var d2 = dx * dx + dy * dy + dz * dz;
                if (d2 > r2) continue;

                var x = cx + dx;
                var y = cy + dy;
                var z = cz + dz;
                if (y < 0 || y > 255) continue;

                var state = world.getBlock(x, y, z);
                if (!state || state.isAir()) {
                    skippedAir++;
                    continue;
                }

                if (state.getBlockId() === targetState.getBlockId() && state.getMeta() === targetState.getMeta()) {
                    continue;
                }

                var id = state.getBlockId();
                var idIdx = idMap[id];
                if (idIdx === undefined) {
                    idIdx = idList.length;
                    idMap[id] = idIdx;
                    idList.push(id);
                }

                var tileIdx = -1;
                try {
                    if (world.hasTileEntity(x, y, z)) {
                        var tile = world.getTileEntity(x, y, z);
                        if (tile) {
                            tileIdx = tileList.length;
                            tileList.push(String(tile.getData()));
                        }
                    }
                } catch (e2) {}

                var dist = Math.sqrt(d2);
                var tick = Math.floor((dist / RADIUS) * SPREAD_TICKS);
                if (tick < 0) tick = 0;
                if (tick > SPREAD_TICKS) tick = SPREAD_TICKS;

                var b = buckets[tick];
                b.push(x);
                b.push(y);
                b.push(z);
                b.push(idIdx);
                b.push(state.getMeta());
                b.push(tileIdx);
                changed++;
            }
        }
    }

    if (changed <= 0) {
        p.send("\u00a7e[Kapla] Degisecek blok bulunamadi. Airler ve zaten ayni bloklar atlandi.");
        return;
    }

    mappet.set(STATE_KEY, "1");
    mappet.set(PHASE_KEY, "spreading");
    mappet.set(PULL_KEY, "0");
    c.setValue("kapla_buckets", buckets);
    c.setValue("kapla_id_list", idList);
    c.setValue("kapla_tile_list", tileList);
    c.setValue("kapla_step", 0);
    c.setValue("kapla_restore_step", SPREAD_TICKS);
    c.setValue("kapla_target_id", spec.id);
    c.setValue("kapla_target_meta", spec.meta);
    c.setValue("kapla_cx", cx);
    c.setValue("kapla_cy", cy);
    c.setValue("kapla_cz", cz);
    c.setValue("kapla_count", changed);
    c.setValue("kapla_hold_ticks", 0);

    world.playSound(SOUND_START, cx, cy + 1, cz, 3.5, 0.65);
    world.playSound("minecraft:block.portal.trigger", cx, cy + 1, cz, 1.8, 0.8);
    p.send("\u00a7a[Kapla] \u00a7f" + changed + " blok \u00a7d" + spec.id + ":" + spec.meta + "\u00a7f olarak yayiliyor. Air atlandi: " + skippedAir + ".");

    c.scheduleScript("spreadStep", 1);
}

function spreadStep(c) {
    if (String(mappet.get(STATE_KEY)) !== "1") return;
    if (String(mappet.get(PHASE_KEY)) !== "spreading") return;

    var world = c.getWorld();
    var buckets = c.getValue("kapla_buckets");
    var step = Number(c.getValue("kapla_step"));
    var targetId = String(c.getValue("kapla_target_id"));
    var targetMeta = Number(c.getValue("kapla_target_meta"));
    var cx = Number(c.getValue("kapla_cx"));
    var cy = Number(c.getValue("kapla_cy"));
    var cz = Number(c.getValue("kapla_cz"));

    if (String(mappet.get(PULL_KEY)) === "1") {
        var restoreFrom = step - 1;
        if (restoreFrom < 0) restoreFrom = 0;
        if (restoreFrom > SPREAD_TICKS) restoreFrom = SPREAD_TICKS;
        c.setValue("kapla_restore_step", restoreFrom);
        beginRestore(c, world, cx, cy, cz, true);
        return;
    }

    if (!buckets || step > SPREAD_TICKS) {
        mappet.set(PHASE_KEY, "holding");
        world.playSound(SOUND_DONE, cx, cy + 1, cz, 3.0, 1.2);
        c.setValue("kapla_hold_ticks", 0);
        c.scheduleScript("holdStep", HOLD_CHECK_INTERVAL);
        return;
    }

    var target = mappet.createBlockState(targetId, targetMeta);
    var list = buckets[step] || [];
    for (var i = 0; i < list.length; i += 6) {
        world.setBlock(target, list[i], list[i + 1], list[i + 2]);
    }

    if (list.length > 0) {
        var t = step / SPREAD_TICKS;
        world.playSound(SOUND_GROW, cx, cy + 1, cz, 1.2, 0.65 + t * 0.8);
        if (step % 8 === 0) world.playSound(SOUND_PLACE, cx, cy + 1, cz, 0.8, 0.75 + t * 0.6);
        spawnRingParticles(world, cx, cy, cz, Math.max(1, t * RADIUS));
    }

    c.setValue("kapla_step", step + 1);
    c.scheduleScript("spreadStep", 1);
}

function holdStep(c) {
    if (String(mappet.get(STATE_KEY)) !== "1") return;
    if (String(mappet.get(PHASE_KEY)) !== "holding") return;

    var world = c.getWorld();
    var cx = Number(c.getValue("kapla_cx"));
    var cy = Number(c.getValue("kapla_cy"));
    var cz = Number(c.getValue("kapla_cz"));
    var holdTicks = Number(c.getValue("kapla_hold_ticks"));
    if (!isFinite(holdTicks)) holdTicks = 0;

    if (String(mappet.get(PULL_KEY)) === "1" || holdTicks >= HOLD_TICKS) {
        c.setValue("kapla_restore_step", SPREAD_TICKS);
        beginRestore(c, world, cx, cy, cz, String(mappet.get(PULL_KEY)) === "1");
        return;
    }

    c.setValue("kapla_hold_ticks", holdTicks + HOLD_CHECK_INTERVAL);
    c.scheduleScript("holdStep", HOLD_CHECK_INTERVAL);
}

function restoreStep(c) {
    if (String(mappet.get(STATE_KEY)) !== "1") return;
    if (String(mappet.get(PHASE_KEY)) !== "restoring") return;
    mappet.set(PHASE_KEY, "restoring");

    var world = c.getWorld();
    var buckets = c.getValue("kapla_buckets");
    var idList = c.getValue("kapla_id_list");
    var tileList = c.getValue("kapla_tile_list");
    var step = Number(c.getValue("kapla_restore_step"));
    var cx = Number(c.getValue("kapla_cx"));
    var cy = Number(c.getValue("kapla_cy"));
    var cz = Number(c.getValue("kapla_cz"));

    if (!buckets || !idList || step < 0) {
        mappet.set(STATE_KEY, "0");
        mappet.set(PHASE_KEY, "idle");
        mappet.set(PULL_KEY, "0");
        world.playSound("minecraft:entity.player.levelup", cx, cy + 1, cz, 2.5, 1.25);
        world.playSound(SOUND_RESTORE, cx, cy + 1, cz, 2.0, 1.1);
        return;
    }

    var list = buckets[step] || [];
    for (var i = 0; i < list.length; i += 6) {
        var x = list[i];
        var y = list[i + 1];
        var z = list[i + 2];
        var id = idList[list[i + 3]];
        var meta = list[i + 4];
        var tileIdx = list[i + 5];
        var state = mappet.createBlockState(id, meta);

        if (tileIdx >= 0 && tileList && tileList[tileIdx]) {
            try {
                world.setTileEntity(x, y, z, state, mappet.createCompound(String(tileList[tileIdx])));
            } catch (e1) {
                world.setBlock(state, x, y, z);
            }
        } else {
            world.setBlock(state, x, y, z);
        }
    }

    if (list.length > 0) {
        var t = step / SPREAD_TICKS;
        world.playSound(SOUND_RESTORE, cx, cy + 1, cz, 1.1, 0.8 + (1 - t) * 0.6);
        spawnRestoreParticles(world, cx, cy, cz, Math.max(1, t * RADIUS));
    }

    c.setValue("kapla_restore_step", step - 1);
    c.scheduleScript("restoreStep", RESTORE_INTERVAL);
}

function beginRestore(c, world, cx, cy, cz, pulled) {
    mappet.set(PHASE_KEY, "restoring");
    mappet.set(PULL_KEY, "0");

    if (pulled) {
        world.playSound(SOUND_PULL, cx, cy + 1, cz, 2.2, 1.45);
        world.playSound(SOUND_RESTORE, cx, cy + 1, cz, 1.8, 0.75);
    } else {
        world.playSound(SOUND_DONE, cx, cy + 1, cz, 2.2, 0.8);
    }

    c.scheduleScript("restoreStep", 1);
}

function pullBackNow(c, p) {
    if (String(mappet.get(STATE_KEY)) !== "1") {
        p.send("\u00a7e[Kapla] Aktif yayilim yok.");
        return;
    }

    var phase = String(mappet.get(PHASE_KEY) || "idle");
    if (phase === "restoring") {
        p.send("\u00a7e[Kapla] Zaten geri cekiliyor.");
        return;
    }

    mappet.set(PULL_KEY, "1");
    p.send("\u00a7e[Kapla] Geri cekme istegi verildi. Aktif dalga kendi kaydiyla topluyor.");
}

function spawnRingParticles(world, cx, cy, cz, radius) {
    var type = mappet.getParticleType("endRod");
    if (!type) return;

    world.spawnParticles(type, false, cx, cy + 1, cz, 18, radius * 0.35, radius * 0.18, radius * 0.35, 0.05);
}

function spawnRestoreParticles(world, cx, cy, cz, radius) {
    var type = mappet.getParticleType("villagerHappy");
    if (!type) return;

    world.spawnParticles(type, false, cx, cy + 1, cz, 14, radius * 0.3, radius * 0.15, radius * 0.3, 0.04);
}

function parseBlockSpec(text) {
    var parts = trim(text).split(/\s+/);
    var id = parts[0] || "minecraft:stone";
    var meta = 0;

    if (parts.length > 1 && isFinite(Number(parts[1]))) {
        meta = Math.max(0, Math.floor(Number(parts[1])));
    }

    if (id.indexOf(":") === -1) {
        id = "minecraft:" + id;
    }

    return { id: id, meta: meta };
}

function isKaplaCommand(msg) {
    var s = lower(trim(msg));
    if (s.charAt(0) === "!") s = trim(s.substring(1));
    return s.indexOf("kapla") === 0;
}

function removeCommand(msg) {
    msg = trim(msg);
    var lowerMsg = lower(msg);
    if (lowerMsg.charAt(0) === "!") {
        msg = trim(msg.substring(1));
        lowerMsg = lower(msg);
    }
    if (lowerMsg.indexOf("kapla") === 0) return msg.substring(5);
    return msg;
}

function getPlayer(c) {
    try {
        var s = c.getSubject();
        if (s && s.isPlayer()) return s;
    } catch (e1) {}

    try { return c.getPlayer(); } catch (e2) {}
    return null;
}

function trim(s) {
    return String(s || "").replace(/^\s+|\s+$/g, "");
}

function lower(s) {
    return String(s || "").toLowerCase();
}
