// Kisisel Skin Ayar - Mappet 1.12.2 / Nashorn
// Chat trigger: message event -> this script -> main
// Kullanici: sadece grimdlxs
//
// Chat:
//   !ayar
//   !ayar <oyuncu> <skin_url>
//   !ayar reset <oyuncu>
//   !ayar temiz
//
// Sistem mantigi:
// - Hedefin mevcut morph NBT'si kopyalanir.
// - Blockbuster CustomMorph icindeki Multi-skin / Skin tag'i korunur, sadece Path URL'si degistirilir.
// - Metamorph PacketMorphPlayer sadece grimdlxs client'ina gonderilir.
// - Gercek entity gizlenmez; bodypart, pose, hareket ve morph render'i client tarafinda aynen korunur.

var OWNER = "grimdlxs";
var STATE_KEY = "personal_skin_overrides_v1";
var RUN_KEY = "personal_skin_overrides_run_v1";
var LOOP_INTERVAL = 4; // Morph degisimi normal paketle ustune yazarsa hizli geri bas.
var HIDE_REAL_ENTITY = false; // Eski fake/hide sistemi kapali. Sadece panic eski gizlemeyi temizler.

var SPacketDestroyEntities = Java.type("net.minecraft.network.play.server.SPacketDestroyEntities");
var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.server.SPacketSpawnPlayer");
var SPacketEntityMetadata = Java.type("net.minecraft.network.play.server.SPacketEntityMetadata");
var SPacketEntityEquipment = Java.type("net.minecraft.network.play.server.SPacketEntityEquipment");
var SPacketEntityVelocity = Java.type("net.minecraft.network.play.server.SPacketEntityVelocity");
var EntityEquipmentSlot = Java.type("net.minecraft.inventory.EntityEquipmentSlot");
var PacketMorphPlayer = Java.type("mchorse.metamorph.network.common.survival.PacketMorphPlayer");
var MetamorphDispatcher = Java.type("mchorse.metamorph.network.Dispatcher");

function defaultState() {
    return { active: false, runId: 0, overrides: {}, hidden: {} };
}

function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    if (typeof raw === "object") {
        if (!raw.overrides) raw.overrides = {};
        if (!raw.hidden) raw.hidden = {};
        return raw;
    }

    try {
        var s = JSON.parse(String(raw));
        if (!s.overrides) s.overrides = {};
        if (!s.hidden) s.hidden = {};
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
    if (!p || !p.isPlayer()) return;

    var msg = "";
    try { msg = String(c.getValue("message") || ""); } catch (e) {}

    if (msg.length > 0 && msg.indexOf("!ayar") !== 0) return;

    try { c.cancel(); } catch (e1) {}

    if (!isOwner(p)) {
        if (msg.indexOf("!ayar") === 0) p.send("\u00a7cBu sistemi sadece " + OWNER + " kullanabilir.");
        return;
    }

    if (msg.length > 0) {
        handleChat(c, p, msg);
    } else {
        startLoop(c, false);
        openMenu(c, p);
    }
}

function handleChat(c, p, msg) {
    var text = trim(msg.substring("!ayar".length));
    if (text.length === 0) {
        openMenu(c, p);
        return;
    }

    var parts = text.split(/\s+/);
    var first = lower(parts[0]);

    if (first === "panic" || first === "fix") {
        panic(c);
        return;
    }

    if (first === "reset" || first === "sil") {
        if (parts.length < 2) {
            p.send("\u00a7cKullanim: !ayar reset <oyuncu>");
            return;
        }
        resetOverride(c, p, parts[1]);
        return;
    }

    if (first === "temiz" || first === "clear" || first === "resetall") {
        clearAll(c, p);
        return;
    }

    if (parts.length < 2) {
        p.send("\u00a7cKullanim: !ayar <oyuncu> <skin_url>");
        return;
    }

    var targetName = parts[0];
    var url = text.substring(targetName.length);
    url = trim(url);
    applyOverride(c, p, targetName, url);
}

function openMenu(c, p) {
    var ui = mappet.createUI(c, "handler").background();
    var root = ui.getCurrent();
    root.rxy(0.5, 0.5).wh(380, 255).anchor(0.5, 0.5);

    ui.graphics().rect(0, 0, 380, 255, 0xDD090A10).rxy(0, 0).wh(380, 255).anchor(0, 0);
    ui.graphics().rect(0, 0, 380, 28, 0xEE14121D).rxy(0, 0).wh(380, 28).anchor(0, 0);
    ui.graphics().rect(0, 0, 380, 1, 0xFFB26CFF).rxy(0, 0).wh(380, 1).y(28).anchor(0, 0);

    ui.label("\u00a7d\u00a7lKisisel Skin Ayar \u00a78- \u00a77sadece sen gorursun")
        .x(12).y(8).wh(330, 12).anchor(0, 0).labelAnchor(0, 0.5);
    ui.icon("close").id("close").x(352).y(5).wh(18, 18).anchor(0, 0);

    ui.label("\u00a77Oyuncu").x(14).y(42).wh(80, 12).anchor(0, 0);
    ui.textbox("", 32).id("target").x(14).y(56).wh(160, 20).anchor(0, 0)
        .tooltip("Skinini sadece kendi gozunde degistirmek istedigin oyuncu.", 1);

    ui.label("\u00a77Skin URL").x(14).y(84).wh(100, 12).anchor(0, 0);
    ui.textbox("", 1024).id("url").x(14).y(98).wh(352, 20).anchor(0, 0)
        .tooltip("Blockbuster player skin URL. Ornek: https://.../skin.png", 1);

    ui.button("\u00a7aUygula").id("apply").x(14).y(128).wh(82, 22).anchor(0, 0);
    ui.button("\u00a7eReset").id("reset").x(104).y(128).wh(82, 22).anchor(0, 0);
    ui.button("\u00a7cHepsini Temizle").id("clear").x(194).y(128).wh(112, 22).anchor(0, 0);
    ui.button("\u00a77Loop Yenile").id("start").x(314).y(128).wh(52, 22).anchor(0, 0);

    var names = onlineNames(c);
    if (names.length > 0) {
        ui.label("\u00a77Online oyuncular").x(14).y(162).wh(130, 12).anchor(0, 0);
        ui.stringList(names, -1).id("players").x(14).y(178).wh(160, 62).anchor(0, 0);
    }

    drawActiveList(ui, loadState());

    p.openUI(ui, true);
}

function drawActiveList(ui, s) {
    ui.label("\u00a77Aktif override").x(194).y(162).wh(130, 12).anchor(0, 0);

    var y = 180;
    var count = 0;
    for (var uuid in s.overrides) {
        var o = s.overrides[uuid];
        if (!o || !o.enabled) continue;
        ui.label("\u00a7f" + o.name).x(194).y(y).wh(160, 12).anchor(0, 0);
        y += 14;
        count++;
        if (count >= 4) break;
    }

    if (count === 0) {
        ui.label("\u00a78Yok.").x(194).y(180).wh(160, 12).anchor(0, 0);
    }
}

function handler(c) {
    var p = c.getSubject();
    if (!p || !isOwner(p)) return;

    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = String(ctx.getLast());
    var data = ctx.getData();

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "players") {
        var selected = data.getString("players");
        if (selected) p.getStates().setString("skin_ayar_selected", selected);
        if (selected && ctx.get("target")) {
            try {
                ctx.get("target").label(selected);
                ctx.sendToPlayer();
            } catch (e) {}
        }
        return;
    }

    if (last === "start") {
        startLoop(c, true);
        p.send("\u00a7aKisisel skin loop yenilendi.");
        openMenu(c, p);
        return;
    }

    if (last === "apply") {
        var applyTarget = data.getString("target");
        if (!applyTarget || trim(applyTarget).length === 0) applyTarget = p.getStates().getString("skin_ayar_selected");
        applyOverride(c, p, applyTarget, data.getString("url"));
        openMenu(c, p);
        return;
    }

    if (last === "reset") {
        var resetTarget = data.getString("target");
        if (!resetTarget || trim(resetTarget).length === 0) resetTarget = p.getStates().getString("skin_ayar_selected");
        resetOverride(c, p, resetTarget);
        openMenu(c, p);
        return;
    }

    if (last === "clear") {
        clearAll(c, p);
        openMenu(c, p);
        return;
    }
}

function applyOverride(c, viewer, targetName, url) {
    targetName = trim(String(targetName || ""));
    url = trim(String(url || ""));

    if (targetName.length === 0 || url.length === 0) {
        viewer.send("\u00a7cOyuncu ve URL gir.");
        return;
    }

    var target = findPlayer(c, targetName);
    if (!target) {
        viewer.send("\u00a7cOyuncu online degil: " + targetName);
        return;
    }

    if (target.isSame(viewer)) {
        viewer.send("\u00a7eKendi skinini bu sistemle degistirmene gerek yok.");
        return;
    }

    var testMorph = buildSkinMorph(target, url);
    if (!testMorph) {
        viewer.send("\u00a7c[Ayar] Bu oyuncunun aktif morph'u okunamadi. Bodypart korumak icin islem iptal.");
        return;
    }

    var s = loadState();
    var uuid = uuidOf(target);
    s.active = true;
    s.overrides[uuid] = {
        name: target.getName(),
        url: url,
        enabled: true,
        updatedAt: nowMs()
    };
    saveState(s);

    if (s.hidden[uuid]) {
        restoreTarget(viewer, target);
        delete s.hidden[uuid];
    }
    saveState(s);

    sendMorphToViewer(viewer, target, testMorph);
    startLoop(c, true);
    viewer.send("\u00a7d[Ayar] \u00a7f" + target.getName() + " \u00a77artik sadece sende bu skinle gorunecek.");
    c.getWorld().playSound("minecraft:block.note.pling", viewer.getPosition().x, viewer.getPosition().y, viewer.getPosition().z, 0.6, 1.8);
}

function resetOverride(c, viewer, targetName) {
    targetName = trim(String(targetName || ""));
    if (targetName.length === 0) {
        viewer.send("\u00a7cReset icin oyuncu adi yaz.");
        return;
    }

    var s = loadState();
    var target = findPlayer(c, targetName);
    var removed = false;

    if (target) {
        var uuid = uuidOf(target);
        if (s.overrides[uuid]) {
            delete s.overrides[uuid];
            removed = true;
        }
        if (s.hidden[uuid]) {
            restoreTarget(viewer, target);
            delete s.hidden[uuid];
        } else {
            restoreTarget(viewer, target);
        }
        sendOriginalMorphToViewer(viewer, target);
    } else {
        for (var id in s.overrides) {
            if (lower(s.overrides[id].name) === lower(targetName)) {
                delete s.overrides[id];
                delete s.hidden[id];
                removed = true;
            }
        }
    }

    if (!hasEnabledOverrides(s)) s.active = false;
    saveState(s);
    viewer.send(removed ? "\u00a7a[Ayar] Resetlendi: " + targetName : "\u00a7e[Ayar] Kayit yok: " + targetName);
}

function clearAll(c, viewer) {
    var s = loadState();
    for (var uuid in s.hidden) {
        var target = c.getServer().getEntity(String(uuid));
        if (target && target.isPlayer()) {
            restoreTarget(viewer, target);
            sendOriginalMorphToViewer(viewer, target);
        }
    }

    for (var id in s.overrides) {
        var t = c.getServer().getEntity(String(id));
        if (t && t.isPlayer()) sendOriginalMorphToViewer(viewer, t);
    }

    saveState(defaultState());
    viewer.send("\u00a7a[Ayar] Tum kisisel skin ayarlari temizlendi.");
}

function panic(c) {
    var p = c.getSubject();
    if (!p || !isOwner(p)) return;

    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        if (!players[i].isSame(p)) {
            restoreTarget(p, players[i]);
            sendOriginalMorphToViewer(p, players[i]);
        }
    }

    saveState(defaultState());
    mappet.set(RUN_KEY, 0);
    p.send("\u00a7a[Ayar] Panic restore tamam. Kaybolan oyuncular geri cagrildi.");
}

function startLoop(c, force) {
    var s = loadState();
    if (!force && s.active && s.runId && Number(mappet.get(RUN_KEY)) === Number(s.runId)) return;

    var runId = nowMs();
    s.active = true;
    s.runId = runId;
    saveState(s);
    mappet.set(RUN_KEY, runId);
    c.setValue("skin_run_id", runId);
    c.scheduleScript("skinLoop", 1);
}

function skinLoop(c) {
    var runId = Number(c.getValue("skin_run_id"));
    var s = loadState();
    if (!s.active || Number(s.runId) !== runId || Number(mappet.get(RUN_KEY)) !== runId) return;

    var viewer = findPlayer(c, OWNER);
    if (viewer) {
        var any = false;
        for (var uuid in s.overrides) {
            var o = s.overrides[uuid];
            if (!o || !o.enabled) continue;

            any = true;

            var target = c.getServer().getEntity(String(uuid));
            if (!target || !target.isPlayer()) continue;
            if (target.getDimension() !== viewer.getDimension()) continue;

            if (s.hidden[uuid]) {
                restoreTarget(viewer, target);
                delete s.hidden[uuid];
            }
            var morph = buildSkinMorph(target, o.url);
            if (morph) sendMorphToViewer(viewer, target, morph);
        }

        if (!any) {
            s.active = false;
        }
    }

    saveState(s);
    if (s.active) c.scheduleScript("skinLoop", LOOP_INTERVAL);
}

function buildSkinMorph(target, url) {
    url = trim(String(url || ""));

    var current = null;
    try { current = target.getMorph(); } catch (e1) {}

    if (current) {
        try {
            var nbt = mappet.toNBT(current);
            applyBlockbusterSkin(nbt, url);
            return mappet.createMorph(nbt);
        } catch (e2) {}
    }

    return null;
}

function sendMorphToViewer(viewer, target, morph) {
    if (!viewer || !target || !morph) return false;
    if (!viewerCanTrack(viewer, target)) return false;

    try {
        MetamorphDispatcher.sendTo(new PacketMorphPlayer(getEntityId(target), morph), getMcPlayer(viewer));
        return true;
    } catch (e1) {
        try {
            var packet = new PacketMorphPlayer(getEntityId(target), morph);
            MetamorphDispatcher.DISPATCHER.sendTo(packet, getMcPlayer(viewer));
            return true;
        } catch (e2) {}
    }
    return false;
}

function sendOriginalMorphToViewer(viewer, target) {
    if (!viewer || !target) return false;
    if (!viewerCanTrack(viewer, target)) return false;

    var morph = null;
    try { morph = target.getMorph(); } catch (e1) {}

    try {
        MetamorphDispatcher.sendTo(new PacketMorphPlayer(getEntityId(target), morph), getMcPlayer(viewer));
        return true;
    } catch (e2) {
        try {
            var packet = new PacketMorphPlayer(getEntityId(target), morph);
            MetamorphDispatcher.DISPATCHER.sendTo(packet, getMcPlayer(viewer));
            return true;
        } catch (e3) {}
    }

    return false;
}

function viewerCanTrack(viewer, target) {
    if (!viewer || !target || viewer.isSame(target)) return false;
    if (viewer.getDimension() !== target.getDimension()) return false;

    try {
        var a = viewer.getPosition();
        var b = target.getPosition();
        var dx = Number(a.x) - Number(b.x);
        var dy = Number(a.y) - Number(b.y);
        var dz = Number(a.z) - Number(b.z);
        return dx * dx + dy * dy + dz * dz <= 256 * 256;
    } catch (e) {}

    return true;
}

function applyBlockbusterSkin(nbt, url) {
    var skin = null;
    try { skin = nbt.get("Skin"); } catch (e1) {}

    if (skin && skin.isList && skin.isList()) {
        var list = nbt.getList("Skin");
        if (list.size() > 0) {
            var rawArray = [];
            try { rawArray = list.toArray(); } catch (e2) {}

            var index = findSkinPathIndex(list, rawArray);
            var raw = rawArray[index];

            if (getNbtType(raw) === 8) {
                list.setString(index, url);
                nbt.setList("Skin", list);
                return true;
            }

            var child = list.getCompound(index);
            child.setString("Path", url);
            list.setCompound(index, child);
            nbt.setList("Skin", list);
            return true;
        }

        var emptyChild = mappet.createCompound();
        emptyChild.setString("Path", url);
        list.addCompound(emptyChild);
        nbt.setList("Skin", list);
        return true;
    }

    if (skin && String(skin).length > 0 && skin.isCompound && skin.isCompound()) {
        skin.setString("Path", url);
        nbt.setCompound("Skin", skin);
        return true;
    }

    nbt.setNBT("Skin", '[{Path:"' + escapeNBT(url) + '"}]');
    return true;
}

function findSkinPathIndex(list, rawArray) {
    var fallback = 0;
    var count = Number(list.size());

    for (var i = 0; i < count; i++) {
        var raw = rawArray && rawArray.length > i ? rawArray[i] : null;
        var type = getNbtType(raw);
        var value = "";

        if (type === 8) {
            try { value = String(list.getString(i)); } catch (e1) {}
        } else {
            try { value = String(list.getCompound(i).getString("Path")); } catch (e2) {}
        }

        if (i === 0 || value.length > 0) fallback = i;
        if (isUrl(value)) return i;
    }

    return fallback;
}

function getNbtType(raw) {
    if (!raw) return -1;
    try { return Number(raw.func_74732_a()); } catch (e1) {}
    try { return Number(raw.getId()); } catch (e2) {}
    return -1;
}

function hasEnabledOverrides(s) {
    if (!s || !s.overrides) return false;

    for (var uuid in s.overrides) {
        var o = s.overrides[uuid];
        if (o && o.enabled) return true;
    }

    return false;
}

function hideTarget(viewer, target) {
    if (!viewer || !target || viewer.isSame(target)) return;
    try {
        var ids = Java.to([getEntityId(target)], "int[]");
        sendPacket(viewer, new SPacketDestroyEntities(ids));
    } catch (e) {}
}

function restoreTarget(viewer, target) {
    if (!viewer || !target || viewer.isSame(target)) return;
    if (viewer.getDimension() !== target.getDimension()) return;

    try {
        var world = getWorldServer(target);
        var tracker = callAny(world, ["getEntityTracker", "func_73039_n"], []);
        var map = fieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);
        var entry = callAny(map, ["lookup", "func_76041_a"], [getEntityId(target)]);
        if (entry != null) {
            var mcViewer = getMcPlayer(viewer);
            callAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcViewer]);
            callAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcViewer]);
        }
    } catch (e1) {}

    try {
        var mcTarget = getMcPlayer(target);
        var entityId = getEntityId(target);
        sendPacket(viewer, new SPacketSpawnPlayer(mcTarget));
        try { sendPacket(viewer, new SPacketEntityMetadata(entityId, callAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true)); } catch (e2) {}
        try { sendPacket(viewer, new SPacketEntityVelocity(mcTarget)); } catch (e3) {}

        var slots = EntityEquipmentSlot.values();
        for (var i = 0; i < slots.length; i++) {
            var slot = slots[i];
            var stack = callAny(mcTarget, ["getItemStackFromSlot", "func_184582_a"], [slot]);
            sendPacket(viewer, new SPacketEntityEquipment(entityId, slot, stack));
        }
    } catch (e4) {}
}

function callAny(object, names, args) {
    args = args || [];
    for (var i = 0; i < names.length; i++) {
        try {
            var direct = object[names[i]];
            if (typeof direct === "function") return direct.apply(object, args);
        } catch (e) {}
    }

    var cls = object.getClass();
    while (cls != null) {
        var methods = cls.getDeclaredMethods();
        for (var m = 0; m < methods.length; m++) {
            var method = methods[m];
            var name = String(method.getName());
            if (names.indexOf(name) !== -1 && method.getParameterTypes().length === args.length) {
                method.setAccessible(true);
                return method.invoke(object, Java.to(args, "java.lang.Object[]"));
            }
        }
        cls = cls.getSuperclass();
    }

    throw "Method bulunamadi: " + names.join("/");
}

function fieldAny(object, names) {
    for (var i = 0; i < names.length; i++) {
        try {
            var value = object[names[i]];
            if (value != null) return value;
        } catch (e) {}
    }

    var cls = object.getClass();
    while (cls != null) {
        for (var n = 0; n < names.length; n++) {
            try {
                var field = cls.getDeclaredField(names[n]);
                field.setAccessible(true);
                return field.get(object);
            } catch (e2) {}
        }
        cls = cls.getSuperclass();
    }

    throw "Field bulunamadi: " + names.join("/");
}

function getMcPlayer(player) {
    return player.getMinecraftPlayer();
}

function getEntityId(player) {
    return Number(callAny(getMcPlayer(player), ["getEntityId", "func_145782_y"], []));
}

function getWorldServer(player) {
    var mcPlayer = getMcPlayer(player);
    try { return fieldAny(mcPlayer, ["world", "field_70170_p"]); } catch (e) {}
    return callAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []);
}

function sendPacket(player, packet) {
    var mcPlayer = getMcPlayer(player);
    var connection = fieldAny(mcPlayer, ["connection", "field_71135_a"]);
    try { connection.sendPacket(packet); return; } catch (e) {}
    callAny(connection, ["sendPacket", "func_147359_a"], [packet]);
}

function findPlayer(c, name) {
    name = lower(trim(String(name || "")));
    if (name.length === 0) return null;

    var direct = null;
    try { direct = c.getServer().getPlayer(name); } catch (e1) {}
    if (direct) return direct;

    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        if (lower(players[i].getName()) === name) return players[i];
    }
    return null;
}

function onlineNames(c) {
    var players = getPlayers(c);
    var names = [];
    for (var i = 0; i < players.length; i++) names.push(players[i].getName());
    return names;
}

function getPlayers(c) {
    var out = [];
    try {
        var list = c.getServer().getAllPlayers();
        if (list.size) {
            for (var i = 0; i < list.size(); i++) out.push(list.get(i));
        } else if (list.length !== undefined) {
            for (var j = 0; j < list.length; j++) out.push(list[j]);
        }
        return out;
    } catch (e1) {}

    try {
        var ents = c.getServer().getEntities("@a");
        for (var k = 0; k < ents.size(); k++) out.push(ents.get(k));
    } catch (e2) {}

    return out;
}

function uuidOf(p) {
    return String(p.getUniqueId());
}

function isOwner(p) {
    return p && p.isPlayer && p.isPlayer() && lower(p.getName()) === lower(OWNER);
}

function escapeNBT(s) {
    return String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function trim(s) {
    return String(s || "").replace(/^\s+|\s+$/g, "");
}

function lower(s) {
    return String(s || "").toLowerCase();
}

function isUrl(s) {
    s = lower(trim(s));
    return s.indexOf("http://") === 0 || s.indexOf("https://") === 0;
}

function nowMs() {
    return Date.now();
}
