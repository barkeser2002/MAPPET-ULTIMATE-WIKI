// MappetToxido - Sorgu Alani
// Baglama:
//   Player Chat trigger   -> this script -> main
//   Player Damaged trigger -> this script -> main  (damage cancel icin)
//   Potion/Effect trigger  -> this script -> main  (varsa, extra koruma icin)
//   Morph Changed trigger  -> this script -> main  (varsa, extra koruma icin)
//
// Komutlar:
//   Sorgula!         - Si0n baktigi oyuncuyla alani acar.
//   Cevap!           - Si0n icin soru menusu acar.
//   Degisim!         - Hedefe morph basar ve morph kilidi koyar.
//   Cagir!           - Alanin 15 blok yakinindaki oyuncuyu taraflardan birine ceker.
//   MorphIzin!       - Si0n'un kendi morph tusu icin kisa izin penceresi acar.
//   Yok! / !Yok      - Aeon'u kan temali hizli vanish moduna alir veya geri getirir.
//   !Bag isim        - Bakilan oyuncunun bagini Aeon'a aktarir.
//   !OzelBag         - Bakilan hedefe ozel bag mesaji menusu acar.
//   Kiril!           - Alani kapatir.
//
// Turkce karakterler normalize edilir: Sorgula!, Cevap!, Degisim!, Cagir!, MorphIzin!, Yok!, Kiril!/Kiril!.

var OWNER = "Si0n";
var OWNER_RP_NAME = "Aeon";
var STATE_KEY = "toxido_efsane_alani_v1";
var BOND_UI_KEY = "toxido_ozel_bag_ui_v1";

var RADIUS = 9.0;
var LOOP_TICKS = 2;
var RAY_RANGE = 40.0;
var MAX_ANSWERS = 8;
var RESISTANCE_TICKS = 60;
var OPENING_TICKS = 36;
var BREAK_TICKS = 28;
var CALL_RANGE = 15.0;
var BOND_RANGE = 15.0;
var OWNER_MORPH_PERMIT_MS = 5000;
var VANISH_LOOP_TICKS = 8;
var VANISH_ALPHA_COLOR = -1593835521; // #a0ffffff as signed ARGB int
var BLOOD_DUST_BLOCK_STATE = 2432; // minecraft:redstone_block state id in 1.12.2 (152 << 4)

var TAG = "\u00a78[\u00a75\u00a7lSorgu\u00a78]\u00a7r ";
var BAR = "\u00a78\u00a7m--------------------------------";

var BAD_POTIONS = [
    "paralysis",
    "ebwizardry:paralysis",
    "transience",
    "ebwizardry:transience",
    "slowness",
    "mining_fatigue",
    "blindness",
    "nausea",
    "weakness",
    "wither",
    "poison",
    "levitation"
];

function defaultState()
{
    return {
        active: false,
        breaking: false,
        runId: 0,
        tick: 0,
        breakTick: 0,
        owner: OWNER,
        targetName: "",
        targetUuid: "",
        dimension: 0,
        centerX: 0,
        centerY: 0,
        centerZ: 0,
        radius: RADIUS,
        question: "",
        waiting: false,
        lastAnswer: "",
        lastAnswerBy: "",
        answerCount: 0,
        answers: [],
        ownerHadMorph: false,
        ownerMorphNbt: "",
        ownerMorphPermitUntil: 0,
        ownerVanished: false,
        ownerVanishRunId: 0,
        ownerVanishOriginalMorphNbt: "",
        ownerVanishOriginalHadMorph: false,
        ownerVanishGhostMorphNbt: "",
        ownerVanishTick: 0,
        ownerHp: 0,
        ownerMaxHp: 0,
        targetMorphLocked: false,
        targetMorphNbt: "",
        targetOriginalMorphNbt: "",
        targetOriginalHadMorph: false,
        allyNames: [],
        enemyNames: [],
        allyMorphs: {},
        allyHadMorphs: {},
        enemyMorphs: {},
        enemyHadMorphs: {}
    };
}

function loadState()
{
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    try
    {
        var s = JSON.parse(String(raw));
        if (!s.owner) s.owner = OWNER;
        if (!s.radius) s.radius = RADIUS;
        if (!s.answers) s.answers = [];
        if (!s.targetName) s.targetName = "";
        if (!s.targetUuid) s.targetUuid = "";
        if (!s.question) s.question = "";
        if (!s.lastAnswer) s.lastAnswer = "";
        if (!s.lastAnswerBy) s.lastAnswerBy = "";
        if (!s.answerCount) s.answerCount = 0;
        if (!s.tick) s.tick = 0;
        if (!s.breakTick) s.breakTick = 0;
        if (!s.ownerMorphNbt) s.ownerMorphNbt = "";
        if (!s.ownerMorphPermitUntil) s.ownerMorphPermitUntil = 0;
        if (!s.ownerVanishRunId) s.ownerVanishRunId = 0;
        if (!s.ownerVanishOriginalMorphNbt) s.ownerVanishOriginalMorphNbt = "";
        if (!s.ownerVanishGhostMorphNbt) s.ownerVanishGhostMorphNbt = "";
        if (!s.ownerVanishTick) s.ownerVanishTick = 0;
        if (!s.ownerHp) s.ownerHp = 0;
        if (!s.ownerMaxHp) s.ownerMaxHp = 0;
        if (!s.targetMorphNbt) s.targetMorphNbt = "";
        if (!s.targetOriginalMorphNbt) s.targetOriginalMorphNbt = "";
        if (!s.allyNames) s.allyNames = [];
        if (!s.enemyNames) s.enemyNames = [];
        if (!s.allyMorphs) s.allyMorphs = {};
        if (!s.allyHadMorphs) s.allyHadMorphs = {};
        if (!s.enemyMorphs) s.enemyMorphs = {};
        if (!s.enemyHadMorphs) s.enemyHadMorphs = {};
        return s;
    }
    catch (e)
    {
        return defaultState();
    }
}

function saveState(s)
{
    mappet.set(STATE_KEY, JSON.stringify(s));
}

function trim(value)
{
    return String(value == null ? "" : value).replace(/^\s+|\s+$/g, "");
}

function normalize(value)
{
    var s = trim(value);
    s = s.replace(/\u0130/g, "I");
    s = s.toLowerCase();
    s = s.replace(/\u00e7/g, "c");
    s = s.replace(/\u011f/g, "g");
    s = s.replace(/\u0131/g, "i");
    s = s.replace(/\u00f6/g, "o");
    s = s.replace(/\u015f/g, "s");
    s = s.replace(/\u00fc/g, "u");
    return trim(s);
}

function commandKey(raw)
{
    var s = normalize(raw);

    while (s.charAt(0) === "/" || s.charAt(0) === "!")
    {
        s = trim(s.substring(1));
    }

    s = s.replace(/[!?.]+$/g, "");
    return trim(s);
}

function commandText(raw)
{
    var s = trim(raw);

    while (s.charAt(0) === "/" || s.charAt(0) === "!")
    {
        s = trim(s.substring(1));
    }

    return trim(s);
}

function commandWord(raw)
{
    var s = commandKey(raw);
    var parts = s.split(/\s+/);
    if (parts.length === 0) return "";

    return trim(parts[0]).replace(/[!?.]+$/g, "");
}

function commandArgs(raw)
{
    var s = commandText(raw);
    var match = s.match(/^\S+\s+([\s\S]*)$/);
    if (!match) return "";

    return trim(match[1]);
}

function isOwner(player)
{
    return player && player.getName && player.getName() === OWNER;
}

function ownerName()
{
    return OWNER_RP_NAME;
}

function nowMillis()
{
    try
    {
        return Date.now();
    }
    catch (e) {}

    return new Date().getTime();
}

function safeCancel(c)
{
    try
    {
        if (c.cancel) c.cancel();
    }
    catch (e) {}
}

function getPlayer(c)
{
    try
    {
        var s = c.getSubject();
        if (s && s.isPlayer && s.isPlayer()) return s;
    }
    catch (e1) {}

    try
    {
        var p = c.getPlayer();
        if (p && p.isPlayer && p.isPlayer()) return p;
    }
    catch (e2) {}

    return null;
}

function readMessage(c)
{
    var keys = ["message", "command", "raw", "text"];

    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var value = c.getValue(keys[i]);
            if (value !== null && value !== undefined && String(value).length > 0) return String(value);
        }
        catch (e) {}
    }

    try
    {
        var event = c.getValue("event");
        if (event && event.getMessage)
        {
            var msg = event.getMessage();
            if (msg !== null && msg !== undefined && String(msg).length > 0) return String(msg);
        }
    }
    catch (e2) {}

    return "";
}

function listSize(list)
{
    if (!list) return 0;

    try
    {
        if (list.size) return list.size();
    }
    catch (e1) {}

    try
    {
        if (list.length !== undefined) return list.length;
    }
    catch (e2) {}

    return 0;
}

function listGet(list, index)
{
    try
    {
        if (list.get) return list.get(index);
    }
    catch (e1) {}

    try
    {
        return list[index];
    }
    catch (e2) {}

    return null;
}

function findPlayer(c, name)
{
    try
    {
        var p = c.getServer().getPlayer(name);
        if (p) return p;
    }
    catch (e1) {}

    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            var q = listGet(players, i);
            if (q && q.getName && q.getName() === name) return q;
        }
    }
    catch (e2) {}

    return null;
}

function hasName(list, name)
{
    if (!list || !name) return false;

    for (var i = 0; i < list.length; i++)
    {
        if (list[i] === name) return true;
    }

    return false;
}

function addName(list, name)
{
    if (!list) list = [];
    if (!hasName(list, name)) list.push(name);
    return list;
}

function removeName(list, name)
{
    var out = [];
    if (!list) return out;

    for (var i = 0; i < list.length; i++)
    {
        if (list[i] !== name) out.push(list[i]);
    }

    return out;
}

function isAllyName(name, state)
{
    return state && hasName(state.allyNames, name);
}

function isEnemyName(name, state)
{
    return state && hasName(state.enemyNames, name);
}

function isProtectedSideName(name, state)
{
    return name === OWNER || isAllyName(name, state);
}

function isTargetSideName(name, state)
{
    return state && (name === state.targetName || isEnemyName(name, state));
}

function vanishJavaType(name)
{
    try { return Java.type(name); } catch (e) {}
    return null;
}

function vanishCallAny(object, names, args)
{
    args = args || [];
    if (!object) throw "Object yok";

    for (var i = 0; i < names.length; i++)
    {
        try
        {
            var direct = object[names[i]];
            if (typeof direct === "function") return direct.apply(object, args);
        }
        catch (e1) {}
    }

    var cls = object.getClass();
    while (cls != null)
    {
        var methods = cls.getDeclaredMethods();
        for (var m = 0; m < methods.length; m++)
        {
            var method = methods[m];
            var name = String(method.getName());
            if (names.indexOf(name) !== -1 && method.getParameterTypes().length === args.length)
            {
                method.setAccessible(true);
                return method.invoke(object, Java.to(args, "java.lang.Object[]"));
            }
        }

        cls = cls.getSuperclass();
    }

    throw "Method bulunamadi: " + names.join("/");
}

function vanishFieldAny(object, names)
{
    if (!object) throw "Object yok";

    for (var i = 0; i < names.length; i++)
    {
        try
        {
            var value = object[names[i]];
            if (value != null) return value;
        }
        catch (e1) {}
    }

    var cls = object.getClass();
    while (cls != null)
    {
        for (var n = 0; n < names.length; n++)
        {
            try
            {
                var field = cls.getDeclaredField(names[n]);
                field.setAccessible(true);
                return field.get(object);
            }
            catch (e2) {}
        }

        cls = cls.getSuperclass();
    }

    throw "Field bulunamadi: " + names.join("/");
}

function vanishMcPlayer(player)
{
    try { return player.getMinecraftPlayer(); } catch (e1) {}
    try { return player.getMinecraftEntity(); } catch (e2) {}
    return null;
}

function vanishEntityId(player)
{
    try { return Number(vanishCallAny(vanishMcPlayer(player), ["getEntityId", "func_145782_y"], [])); } catch (e1) {}
    try { return Number(player.getEntityId()); } catch (e2) {}
    return -1;
}

function vanishSendPacket(player, packet)
{
    try
    {
        var mcPlayer = vanishMcPlayer(player);
        var connection = vanishFieldAny(mcPlayer, ["connection", "field_71135_a"]);
        try { connection.sendPacket(packet); return; } catch (e1) {}
        vanishCallAny(connection, ["sendPacket", "func_147359_a"], [packet]);
    }
    catch (e2) {}
}

function vanishWorldServer(player)
{
    var mcPlayer = vanishMcPlayer(player);
    try { return vanishFieldAny(mcPlayer, ["world", "field_70170_p"]); } catch (e1) {}
    try { return vanishCallAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []); } catch (e2) {}
    return null;
}

function hideTargetForViewer(viewer, target)
{
    if (!viewer || !target) return;
    try
    {
        if (String(viewer.getUniqueId()) === String(target.getUniqueId())) return;

        var SPacketDestroyEntities = vanishJavaType("net.minecraft.network.play.server.SPacketDestroyEntities");
        if (!SPacketDestroyEntities) return;

        var ids = Java.to([vanishEntityId(target)], "int[]");
        vanishSendPacket(viewer, new SPacketDestroyEntities(ids));
    }
    catch (e) {}
}

function restoreTargetForViewer(viewer, target)
{
    if (!viewer || !target) return;

    try
    {
        if (String(viewer.getUniqueId()) === String(target.getUniqueId())) return;
        if (viewer.getDimension && target.getDimension && viewer.getDimension() !== target.getDimension()) return;

        var SPacketSpawnPlayer = vanishJavaType("net.minecraft.network.play.server.SPacketSpawnPlayer");
        var SPacketEntityMetadata = vanishJavaType("net.minecraft.network.play.server.SPacketEntityMetadata");
        var SPacketEntityEquipment = vanishJavaType("net.minecraft.network.play.server.SPacketEntityEquipment");
        var SPacketEntityVelocity = vanishJavaType("net.minecraft.network.play.server.SPacketEntityVelocity");
        var EntityEquipmentSlot = vanishJavaType("net.minecraft.inventory.EntityEquipmentSlot");
        if (!SPacketSpawnPlayer) return;

        try
        {
            var world = vanishWorldServer(target);
            var tracker = vanishCallAny(world, ["getEntityTracker", "func_73039_n"], []);
            var map = vanishFieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);
            var entry = vanishCallAny(map, ["lookup", "func_76041_a"], [vanishEntityId(target)]);
            if (entry != null)
            {
                var mcViewer = vanishMcPlayer(viewer);
                vanishCallAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcViewer]);
                vanishCallAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcViewer]);
            }
        }
        catch (e1) {}

        var mcTarget = vanishMcPlayer(target);
        var entityId = vanishEntityId(target);
        vanishSendPacket(viewer, new SPacketSpawnPlayer(mcTarget));

        try
        {
            if (SPacketEntityMetadata) vanishSendPacket(viewer, new SPacketEntityMetadata(entityId, vanishCallAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true));
        }
        catch (e2) {}

        try
        {
            if (SPacketEntityVelocity) vanishSendPacket(viewer, new SPacketEntityVelocity(mcTarget));
        }
        catch (e3) {}

        try
        {
            if (SPacketEntityEquipment && EntityEquipmentSlot)
            {
                var slots = EntityEquipmentSlot.values();
                for (var i = 0; i < slots.length; i++)
                {
                    var slot = slots[i];
                    var stack = vanishCallAny(mcTarget, ["getItemStackFromSlot", "func_184582_a"], [slot]);
                    vanishSendPacket(viewer, new SPacketEntityEquipment(entityId, slot, stack));
                }
            }
        }
        catch (e4) {}
    }
    catch (e5) {}
}

function applyVanishPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            hideTargetForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}

function restoreVanishPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            restoreTargetForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}

function getRayEntity(player, range)
{
    var ray = null;

    try
    {
        ray = player.rayTrace(range);
    }
    catch (e1) {}

    if (!ray) return null;

    try
    {
        if (ray.isEntity && ray.isEntity()) return ray.getEntity();
    }
    catch (e2) {}

    try
    {
        if (ray.entity) return ray.entity;
    }
    catch (e3) {}

    return null;
}

function isSamePlayer(a, b)
{
    if (!a || !b) return false;

    try
    {
        if (a.isSame && a.isSame(b)) return true;
    }
    catch (e1) {}

    return uuidOf(a) !== "" && uuidOf(a) === uuidOf(b);
}

function sameDimension(a, b)
{
    try
    {
        return !a.getDimension || !b.getDimension || a.getDimension() === b.getDimension();
    }
    catch (e) {}

    return true;
}

function distanceSqBetween(a, b)
{
    try
    {
        var ap = a.getPosition();
        var bp = b.getPosition();
        var dx = ap.x - bp.x;
        var dy = ap.y - bp.y;
        var dz = ap.z - bp.z;
        return dx * dx + dy * dy + dz * dz;
    }
    catch (e) {}

    return 999999999.0;
}

function getLookedBondTarget(owner, range)
{
    if (!range) range = RAY_RANGE;

    var target = getRayEntity(owner, range);
    if (!target || !target.isPlayer || !target.isPlayer()) return null;
    if (isSamePlayer(target, owner)) return null;
    if (!sameDimension(owner, target)) return null;

    return target;
}

function getNearestBondTarget(c, owner)
{
    var best = null;
    var bestDistance = BOND_RANGE * BOND_RANGE;

    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            var p = listGet(players, i);
            if (!p || !p.isPlayer || !p.isPlayer()) continue;
            if (isSamePlayer(p, owner)) continue;
            if (!sameDimension(owner, p)) continue;

            var d = distanceSqBetween(owner, p);
            if (d <= bestDistance)
            {
                best = p;
                bestDistance = d;
            }
        }
    }
    catch (e) {}

    return best;
}

function getCustomBondTarget(c, owner)
{
    return getLookedBondTarget(owner, BOND_RANGE);
}

function uuidOf(entity)
{
    try
    {
        return String(entity.getUniqueId());
    }
    catch (e) {}

    return "";
}

function morphNbtText(entity)
{
    try
    {
        var morph = entity.getMorph();
        if (!morph) return "";

        return String(mappet.toNBT(morph));
    }
    catch (e) {}

    return "";
}

function restoreOwnerMorph(owner, state)
{
    try
    {
        var current = morphNbtText(owner);

        if (state.ownerHadMorph)
        {
            if (state.ownerMorphNbt !== "" && current !== state.ownerMorphNbt)
            {
                owner.setMorph(mappet.createMorph(state.ownerMorphNbt));
            }
        }
        else if (current !== "")
        {
            try { owner.setMorph(null); } catch (e1) {}
        }
    }
    catch (e2) {}
}

function syncOwnerMorphAnchor(owner, state)
{
    if (!owner || !state) return;

    state.ownerMorphNbt = morphNbtText(owner);
    state.ownerHadMorph = state.ownerMorphNbt !== "";
}

function escapeNbtString(value)
{
    return String(value == null ? "" : value).replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
}

function fallbackOwnerMorphNbt(owner)
{
    var skin = "";
    try { skin = owner.getSkin(); } catch (e) {}

    if (skin && String(skin).length > 0)
    {
        return '{Name:"blockbuster.fred_3d",Skin:"' + escapeNbtString(skin) + '",ForcedSettings:0b}';
    }

    return '{Name:"blockbuster.fred_3d",ForcedSettings:0b}';
}

function vanishPosePartsNbt()
{
    return "body:{C:" + VANISH_ALPHA_COLOR + "},bodywear:{C:" + VANISH_ALPHA_COLOR + "},head:{C:" + VANISH_ALPHA_COLOR + "},outer:{C:" + VANISH_ALPHA_COLOR + "},left_arm:{C:" + VANISH_ALPHA_COLOR + "},right_arm:{C:" + VANISH_ALPHA_COLOR + "},left_leg:{C:" + VANISH_ALPHA_COLOR + "},right_leg:{C:" + VANISH_ALPHA_COLOR + "},left_armwear:{C:" + VANISH_ALPHA_COLOR + "},right_armwear:{C:" + VANISH_ALPHA_COLOR + "},left_legwear:{C:" + VANISH_ALPHA_COLOR + "},right_legwear:{C:" + VANISH_ALPHA_COLOR + "}";
}

function transparentOwnerMorphNbt(owner, baseNbt)
{
    baseNbt = trim(baseNbt);
    if (baseNbt.length === 0) baseNbt = fallbackOwnerMorphNbt(owner);

    var changed = baseNbt.replace(/(\b(?:C|Color|color):)-?\d+/g, "$1" + VANISH_ALPHA_COLOR);
    changed = changed.replace(/(\b(?:C|Color|color):)\[[^\]]+\]/g, "$1" + VANISH_ALPHA_COLOR);
    changed = changed.replace(/(\b(?:C|Color|color):")#?[0-9a-fA-F]{8}(")/g, "$1#a0ffffff$2");

    var parts = [
        "body", "bodywear", "head", "outer", "anchor",
        "left_arm", "right_arm", "left_leg", "right_leg",
        "left_armwear", "right_armwear", "left_legwear", "right_legwear",
        "left_wing", "right_wing", "left_ear", "right_ear"
    ];

    for (var i = 0; i < parts.length; i++)
    {
        var re = new RegExp("(\\b" + parts[i] + ":\\{)(?![^\\}]*\\b(?:C|Color|color):)", "g");
        changed = changed.replace(re, "$1C:" + VANISH_ALPHA_COLOR + ",");
    }

    if (changed.indexOf("CustomPose:") === -1)
    {
        changed = changed.replace(/^\{/, "{CustomPose:{Poses:{" + vanishPosePartsNbt() + "}},");
    }
    else if (changed.indexOf("Poses:{") !== -1 && changed.indexOf("body:{") === -1)
    {
        changed = changed.replace(/Poses:\{/, "Poses:{" + vanishPosePartsNbt() + ",");
    }

    return changed;
}

function setOwnerInvisible(owner, value)
{
    try { owner.setInvisible(Boolean(value)); } catch (e) {}
}

function applyOwnerVanishState(c, owner, state, sendPackets, forceMorph)
{
    if (!owner || !state || !state.ownerVanished) return;

    if (!state.ownerVanishGhostMorphNbt || state.ownerVanishGhostMorphNbt.length === 0)
    {
        state.ownerVanishGhostMorphNbt = transparentOwnerMorphNbt(owner, morphNbtText(owner));
        forceMorph = true;
    }

    if (forceMorph)
    {
        try
        {
            applyTargetMorph(owner, state.ownerVanishGhostMorphNbt);
        }
        catch (e1) {}
    }

    setOwnerInvisible(owner, false);
    try { owner.extinguish(); } catch (e2) {}

    if (sendPackets && c) applyVanishPacketsToAll(c, owner);
}

function restoreOwnerVanishMorph(owner, state)
{
    if (!owner || !state) return;

    try
    {
        if (state.ownerVanishOriginalHadMorph && state.ownerVanishOriginalMorphNbt !== "")
        {
            applyTargetMorph(owner, state.ownerVanishOriginalMorphNbt);
        }
        else
        {
            try { owner.setMorph(null); } catch (e1) {}
        }
    }
    catch (e2) {}
}

function spawnBlockBloodParticle(world, name, x, y, z, speed)
{
    try
    {
        var type = mappet.getParticleType(name);
        if (type)
        {
            world.spawnParticles(type, true, x, y, z, 1, 0.0, 0.0, 0.0, speed, BLOOD_DUST_BLOCK_STATE);
            return true;
        }
    }
    catch (e) {}

    return false;
}

function spawnBloodParticle(world, x, y, z, speed)
{
    if (spawnBlockBloodParticle(world, "blockdust", x, y, z, speed)) return;
    if (spawnBlockBloodParticle(world, "blockcrack", x, y, z, speed)) return;
    if (spawnBlockBloodParticle(world, "fallingdust", x, y, z, speed)) return;

    try
    {
        var red = mappet.getParticleType("reddust");
        if (red)
        {
            world.spawnParticles(red, true, x, y, z, 0, 1.0, 0.0, 0.0, 1.0);
        }
    }
    catch (e1) {}
}

function spawnBloodDust(world, x, y, z, count, radius, height, speed)
{
    for (var i = 0; i < count; i++)
    {
        var a = Math.random() * Math.PI * 2.0;
        var r = Math.random() * radius;
        var px = x + Math.cos(a) * r;
        var py = y + (Math.random() - 0.5) * height;
        var pz = z + Math.sin(a) * r;

        spawnBloodParticle(world, px, py, pz, speed);
    }
}

function bloodVanishFx(world, owner, appearing)
{
    if (!world || !owner) return;

    try
    {
        var pos = owner.getPosition();
        var x = pos.x;
        var y = pos.y + 1.0;
        var z = pos.z;

        spawnBloodDust(world, x, y, z, appearing ? 150 : 210, appearing ? 0.42 : 0.58, appearing ? 1.05 : 1.25, appearing ? 0.02 : 0.045);
        spawnBloodDust(world, x, y + 0.35, z, appearing ? 80 : 135, appearing ? 0.24 : 0.38, appearing ? 0.55 : 0.85, appearing ? 0.018 : 0.04);
        spawnBloodDust(world, x, y - 0.45, z, appearing ? 65 : 115, appearing ? 0.58 : 0.72, appearing ? 0.22 : 0.34, appearing ? 0.02 : 0.05);

        play(world, "minecraft:entity.endermen.teleport", x, y, z, 1.5, appearing ? 0.78 : 0.45);
        play(world, "minecraft:entity.wither.hurt", x, y, z, 0.9, appearing ? 0.95 : 0.58);
        play(world, "minecraft:entity.zombie_villager.cure", x, y, z, 0.75, appearing ? 0.62 : 0.36);
    }
    catch (e) {}
}

function scheduleOwnerVanishLoop(c, runId)
{
    try
    {
        c.scheduleScript(VANISH_LOOP_TICKS, function(ctx)
        {
            ownerVanishLoopRun(ctx, runId);
        });
    }
    catch (e) {}
}

function ownerVanishLoopRun(c, runId)
{
    var state = loadState();
    if (!state.ownerVanished || Number(state.ownerVanishRunId) !== Number(runId)) return;

    var owner = findPlayer(c, OWNER);
    if (!owner)
    {
        scheduleOwnerVanishLoop(c, runId);
        return;
    }

    state.ownerVanishTick++;
    applyOwnerVanishState(c, owner, state, true, false);
    saveState(state);
    scheduleOwnerVanishLoop(c, runId);
}

function startOwnerVanish(c, owner)
{
    if (!isOwner(owner)) return;

    var state = loadState();
    if (state.ownerVanished)
    {
        stopOwnerVanish(c, owner);
        return;
    }

    state.ownerVanished = true;
    state.ownerVanishRunId = nowMillis();
    state.ownerVanishTick = 0;
    state.ownerVanishOriginalMorphNbt = morphNbtText(owner);
    state.ownerVanishOriginalHadMorph = state.ownerVanishOriginalMorphNbt !== "";
    state.ownerVanishGhostMorphNbt = transparentOwnerMorphNbt(owner, state.ownerVanishOriginalMorphNbt);

    saveState(state);
    bloodVanishFx(c.getWorld(), owner, false);
    applyOwnerVanishState(c, owner, state, true, true);
    saveState(state);
    scheduleOwnerVanishLoop(c, state.ownerVanishRunId);

    owner.send(TAG + "\u00a74Yok oldun. \u00a78Kan sisi seni sakliyor.");
}

function stopOwnerVanish(c, owner)
{
    if (!isOwner(owner)) return;

    var state = loadState();
    if (!state.ownerVanished)
    {
        owner.send(TAG + "\u00a77Zaten gorunursun.");
        return;
    }

    state.ownerVanished = false;
    state.ownerVanishRunId = 0;
    state.ownerVanishTick = 0;

    setOwnerInvisible(owner, false);
    restoreOwnerVanishMorph(owner, state);
    if (state.active) syncOwnerMorphAnchor(owner, state);

    state.ownerVanishOriginalMorphNbt = "";
    state.ownerVanishOriginalHadMorph = false;
    state.ownerVanishGhostMorphNbt = "";
    saveState(state);

    restoreVanishPacketsToAll(c, owner);
    bloodVanishFx(c.getWorld(), owner, true);
    owner.send(TAG + "\u00a7cGeri geldin.");
}

function ownerMorphPermitActive(state)
{
    return state && state.ownerMorphPermitUntil && state.ownerMorphPermitUntil > nowMillis();
}

function openOwnerMorphPermit(c, owner)
{
    if (!isOwner(owner)) return false;

    var state = loadState();
    if (!state.active)
    {
        if (owner) owner.send(TAG + "\u00a7eMorph izni sorgu alani acikken kullanilir.");
        return false;
    }

    state.ownerMorphPermitUntil = nowMillis() + OWNER_MORPH_PERMIT_MS;
    saveState(state);

    if (owner)
    {
        owner.send(TAG + "\u00a7dMorph izni acildi. \u00a77" + Math.floor(OWNER_MORPH_PERMIT_MS / 1000) + " saniye icinde kendi morph tusunu kullan.");
    }

    return true;
}

function handleOwnerMorphEvent(c, owner, state)
{
    if (!owner || !state) return false;

    if (state.ownerVanished)
    {
        safeCancel(c);
        applyOwnerVanishState(c, owner, state, true, true);
        saveState(state);
        return true;
    }

    if (!state.active) return false;

    if (ownerMorphPermitActive(state))
    {
        syncOwnerMorphAnchor(owner, state);
        saveState(state);
        return true;
    }

    safeCancel(c);
    restoreOwnerMorph(owner, state);
    saveState(state);
    return true;
}

function createMorphFromText(text)
{
    text = trim(text);
    if (text.length === 0) return null;

    try
    {
        return mappet.createMorph(text);
    }
    catch (e1) {}

    try
    {
        return mappet.createMorph(mappet.createCompound(text));
    }
    catch (e2) {}

    return null;
}

function applyTargetMorph(target, morphNbt)
{
    var morph = createMorphFromText(morphNbt);
    if (!morph) return false;

    try
    {
        target.setMorph(morph);
        return true;
    }
    catch (e) {}

    return false;
}

function restoreTargetOriginalMorph(target, state)
{
    if (!target || !state.targetMorphLocked) return;

    try
    {
        if (state.targetOriginalHadMorph && state.targetOriginalMorphNbt !== "")
        {
            applyTargetMorph(target, state.targetOriginalMorphNbt);
        }
        else
        {
            try { target.setMorph(null); } catch (e1) {}
        }
    }
    catch (e2) {}
}

function enforceTargetMorphLock(target, state)
{
    if (!target || !state.targetMorphLocked || state.targetMorphNbt === "") return;

    var current = morphNbtText(target);
    if (current !== state.targetMorphNbt)
    {
        applyTargetMorph(target, state.targetMorphNbt);
    }
}

function getGameMode(player)
{
    try
    {
        return Number(player.getGameMode());
    }
    catch (e) {}

    return -1;
}

function isSpectator(player)
{
    return getGameMode(player) === 3;
}

function stopSpectator(target, state)
{
    if (!target) return;

    if (isSpectator(target))
    {
        try { target.setGameMode(0); } catch (e1) {}
        try { target.send(TAG + "\u00a7cSpectator bu sorguda yasak."); } catch (e2) {}
    }
}

function sideMorphMaps(state, side)
{
    if (side === "ally")
    {
        if (!state.allyMorphs) state.allyMorphs = {};
        if (!state.allyHadMorphs) state.allyHadMorphs = {};
        return { morphs: state.allyMorphs, had: state.allyHadMorphs };
    }

    if (!state.enemyMorphs) state.enemyMorphs = {};
    if (!state.enemyHadMorphs) state.enemyHadMorphs = {};
    return { morphs: state.enemyMorphs, had: state.enemyHadMorphs };
}

function saveSideOriginalMorph(player, state, side)
{
    if (!player || !player.getName) return;

    var maps = sideMorphMaps(state, side);
    var name = player.getName();
    if (maps.morphs[name] !== undefined) return;

    var nbt = morphNbtText(player);
    maps.morphs[name] = nbt;
    maps.had[name] = nbt !== "";
}

function restoreSideOriginalMorph(player, state, side)
{
    if (!player || !player.getName) return;

    var maps = sideMorphMaps(state, side);
    var name = player.getName();
    if (maps.morphs[name] === undefined) return;

    try
    {
        if (maps.had[name] && maps.morphs[name] !== "")
        {
            applyTargetMorph(player, maps.morphs[name]);
        }
        else if (morphNbtText(player) !== "")
        {
            try { player.setMorph(null); } catch (e1) {}
        }
    }
    catch (e2) {}
}

function forgetSideOriginalMorph(name, state, side)
{
    var maps = sideMorphMaps(state, side);
    try { delete maps.morphs[name]; } catch (e1) { maps.morphs[name] = undefined; }
    try { delete maps.had[name]; } catch (e2) { maps.had[name] = undefined; }
}

function enforceSideOriginalMorph(player, state, side)
{
    if (!player || !player.getName) return;

    var maps = sideMorphMaps(state, side);
    var name = player.getName();
    if (maps.morphs[name] === undefined)
    {
        saveSideOriginalMorph(player, state, side);
    }

    var wanted = maps.morphs[name];
    var had = maps.had[name];
    var current = morphNbtText(player);

    if (had && wanted !== "" && current !== wanted)
    {
        applyTargetMorph(player, wanted);
    }
    else if (!had && current !== "")
    {
        try { player.setMorph(null); } catch (e) {}
    }
}

function removePotionIfPresent(player, id)
{
    try
    {
        var potion = mappet.getPotion(id);
        if (potion != null && player.hasPotion(potion))
        {
            player.removePotion(potion);
        }
    }
    catch (e) {}
}

function clearBadPotions(player)
{
    for (var i = 0; i < BAD_POTIONS.length; i++)
    {
        removePotionIfPresent(player, BAD_POTIONS[i]);
    }
}

function applyPotionSafe(player, id, ticks, amplifier, particles)
{
    try
    {
        var potion = mappet.getPotion(id);
        if (potion != null)
        {
            player.applyPotion(potion, ticks, amplifier, particles);
            return true;
        }
    }
    catch (e) {}

    return false;
}

function applyOwnerResistance(player)
{
    if (applyPotionSafe(player, "resistance", RESISTANCE_TICKS, 4, false)) return;
    applyPotionSafe(player, "minecraft:resistance", RESISTANCE_TICKS, 4, false);
}

function protectOwner(c, owner, state)
{
    if (!owner || !isOwner(owner) || !state.active) return;

    try { owner.unlockPosition(); } catch (e1) {}
    try { owner.unlockRotation(); } catch (e2) {}

    clearBadPotions(owner);
    if (state.ownerVanished) applyOwnerVanishState(c, owner, state, false, false);
    else if (ownerMorphPermitActive(state)) syncOwnerMorphAnchor(owner, state);
    else restoreOwnerMorph(owner, state);

    try
    {
        var maxHp = owner.getMaxHp();
        if (maxHp && maxHp > 0)
        {
            state.ownerMaxHp = maxHp;
            state.ownerHp = maxHp;

            if (owner.getHp() < maxHp)
            {
                owner.setHp(maxHp);
            }
        }
    }
    catch (e4) {}

    applyOwnerResistance(owner);

    try { owner.extinguish(); } catch (e6) {}
}

function protectAlly(c, ally, state)
{
    if (!ally || !ally.getName || !state.active || !isAllyName(ally.getName(), state)) return;

    try { ally.unlockPosition(); } catch (e1) {}
    try { ally.unlockRotation(); } catch (e2) {}

    clearBadPotions(ally);
    enforceSideOriginalMorph(ally, state, "ally");

    try
    {
        var maxHp = ally.getMaxHp();
        if (maxHp && maxHp > 0 && ally.getHp() < maxHp)
        {
            ally.setHp(maxHp);
        }
    }
    catch (e4) {}

    applyOwnerResistance(ally);

    try { ally.extinguish(); } catch (e6) {}
}

function handleProtectionEvent(c)
{
    var state = loadState();
    if (!state.active) return false;

    var subject = getPlayer(c);
    if (!subject || !subject.getName || !isProtectedSideName(subject.getName(), state)) return false;

    var morphEvent = false;
    try { morphEvent = c.getValue("morph") != null; } catch (em) {}

    if (morphEvent)
    {
        if (isOwner(subject)) return handleOwnerMorphEvent(c, subject, state);

        safeCancel(c);
        protectAlly(c, subject, state);
        saveState(state);
        return true;
    }

    var damage = null;
    try { damage = c.getValue("damage"); } catch (e1) {}

    if (damage !== null && damage !== undefined)
    {
        safeCancel(c);
        if (isOwner(subject)) protectOwner(c, subject, state);
        else protectAlly(c, subject, state);
        saveState(state);
        return true;
    }

    var eventHint = false;
    try
    {
        eventHint = c.getValue("potion") != null || c.getValue("effect") != null;
    }
    catch (e2) {}

    if (eventHint)
    {
        safeCancel(c);
        if (isOwner(subject)) protectOwner(c, subject, state);
        else protectAlly(c, subject, state);
        saveState(state);
        return true;
    }

    return false;
}

function forceOwnerProtectionEvent(c)
{
    var state = loadState();
    if (!state.active) return false;

    var subject = getPlayer(c);
    if (!subject || !subject.getName || !isProtectedSideName(subject.getName(), state)) return false;

    safeCancel(c);
    if (isOwner(subject)) protectOwner(c, subject, state);
    else protectAlly(c, subject, state);
    saveState(state);
    return true;
}

function handleProtectedMorphEvent(c)
{
    var state = loadState();
    if (!state.active && !state.ownerVanished) return false;

    var subject = getPlayer(c);
    if (!subject || !subject.getName || !isProtectedSideName(subject.getName(), state)) return false;

    if (isOwner(subject)) return handleOwnerMorphEvent(c, subject, state);

    if (!state.active) return false;

    safeCancel(c);
    protectAlly(c, subject, state);
    saveState(state);
    return true;
}

function handleTargetRestrictionEvent(c)
{
    var state = loadState();
    if (!state.active) return false;

    var subject = getPlayer(c);
    if (!subject || !subject.getName || !isTargetSideName(subject.getName(), state)) return false;

    var eventHint = false;
    try
    {
        eventHint = c.getValue("morph") != null || c.getValue("gamemode") != null || c.getValue("gameMode") != null;
    }
    catch (e1) {}

    if (!eventHint) return false;

    safeCancel(c);
    stopSpectator(subject, state);
    enforceTargetMorphLock(subject, state);
    return true;
}

function forceTargetMorphEvent(c)
{
    var state = loadState();
    if (!state.active) return false;

    var subject = getPlayer(c);
    if (!subject || !subject.getName || !isTargetSideName(subject.getName(), state)) return false;

    safeCancel(c);
    stopSpectator(subject, state);
    enforceTargetMorphLock(subject, state);
    return true;
}

function distanceSqToState(pos, state)
{
    var dx = pos.x - state.centerX;
    var dy = pos.y - state.centerY;
    var dz = pos.z - state.centerZ;
    return dx * dx + dy * dy + dz * dz;
}

function horizontalDistance(pos, state)
{
    var dx = pos.x - state.centerX;
    var dz = pos.z - state.centerZ;
    return Math.sqrt(dx * dx + dz * dz);
}

function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed)
{
    var type = mappet.getParticleType(name);
    if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
}

function play(world, name, x, y, z, volume, pitch)
{
    try
    {
        world.playSound(name, x, y, z, volume, pitch);
    }
    catch (e) {}
}

function ring(world, state, y, radius, particle, points, twist)
{
    for (var i = 0; i < points; i++)
    {
        var a = (i / points) * Math.PI * 2 + twist;
        var x = state.centerX + Math.cos(a) * radius;
        var z = state.centerZ + Math.sin(a) * radius;
        spawnFx(world, particle, x, y, z, 1, 0, 0, 0, 0.02);
    }
}

function drawDomain(world, state)
{
    var t = state.tick * 0.12;
    ring(world, state, state.centerY + 0.15, state.radius, "portal", 48, t);
    ring(world, state, state.centerY + 0.95, state.radius, "fireworksSpark", 42, -t * 0.7);
    ring(world, state, state.centerY + 1.85, state.radius * 0.98, "spellWitch", 42, t * 1.1);
    ring(world, state, state.centerY + 2.85, state.radius * 0.88, "portal", 36, -t * 1.2);
    ring(world, state, state.centerY + 3.9, state.radius * 0.62, "fireworksSpark", 28, t * 1.45);
    ring(world, state, state.centerY + 5.0, state.radius * 0.28, "spellWitch", 18, -t * 1.8);

    for (var i = 0; i < 18; i++)
    {
        var a = (i / 18) * Math.PI * 2 + t;
        var x = state.centerX + Math.cos(a) * state.radius;
        var z = state.centerZ + Math.sin(a) * state.radius;
        spawnFx(world, "smoke", x, state.centerY + 1.1, z, 1, 0.02, 0.16, 0.02, 0.01);
        spawnFx(world, "portal", x, state.centerY + 2.4, z, 1, 0, 0, 0, 0.02);
        spawnFx(world, "fireworksSpark", x, state.centerY + 3.7, z, 1, 0.01, 0.05, 0.01, 0.02);
    }

    for (var j = 0; j < 12; j++)
    {
        var b = (j / 12) * Math.PI * 2 - t * 0.8;
        var r = state.radius * (0.15 + (j % 4) * 0.18);
        var sx = state.centerX + Math.cos(b) * r;
        var sz = state.centerZ + Math.sin(b) * r;
        spawnFx(world, "spellWitch", sx, state.centerY + 0.5 + (j % 5) * 0.75, sz, 1, 0.02, 0.05, 0.02, 0.02);
    }

    if (state.tick % 8 === 0)
    {
        play(world, "minecraft:block.portal.ambient", state.centerX, state.centerY + 1.0, state.centerZ, 0.45, 0.6);
    }
}

function startBurst(world, state)
{
    for (var h = 0; h < 11; h++)
    {
        var y = state.centerY + h * 0.46;
        ring(world, state, y, state.radius * (1.12 - h * 0.06), "portal", 64, h * 0.34);
        ring(world, state, y + 0.18, state.radius * (0.98 - h * 0.055), "fireworksSpark", 54, -h * 0.38);
        if (h % 2 === 0)
        {
            ring(world, state, y + 0.34, state.radius * (0.82 - h * 0.045), "spellWitch", 42, h * 0.6);
        }
    }

    spawnFx(world, "spellWitch", state.centerX, state.centerY + 1.5, state.centerZ, 160, state.radius * 0.32, 1.4, state.radius * 0.32, 0.09);
    spawnFx(world, "smoke", state.centerX, state.centerY + 1.2, state.centerZ, 120, state.radius * 0.26, 1.0, state.radius * 0.26, 0.05);
    spawnFx(world, "fireworksSpark", state.centerX, state.centerY + 1.8, state.centerZ, 90, state.radius * 0.18, 0.9, state.radius * 0.18, 0.06);
    play(world, "minecraft:block.portal.trigger", state.centerX, state.centerY + 1.0, state.centerZ, 3.0, 0.42);
    play(world, "minecraft:entity.elder_guardian.curse", state.centerX, state.centerY + 1.0, state.centerZ, 2.0, 0.48);
    play(world, "minecraft:entity.wither.spawn", state.centerX, state.centerY + 1.0, state.centerZ, 1.4, 0.32);
    play(world, "minecraft:entity.enderdragon.growl", state.centerX, state.centerY + 1.0, state.centerZ, 1.2, 0.42);
    play(world, "minecraft:entity.endermen.teleport", state.centerX, state.centerY + 1.0, state.centerZ, 1.7, 0.66);
}

function drawOpening(world, state)
{
    var p = Math.min(1.0, state.tick / OPENING_TICKS);
    var ease = p * p * (3 - 2 * p);
    var r = Math.max(0.7, state.radius * ease);
    var y = state.centerY + 0.2 + ease * 4.2;
    var twist = state.tick * 0.48;

    ring(world, state, state.centerY + 0.12, r, "fireworksSpark", 72, twist);
    ring(world, state, state.centerY + 0.75 + ease * 0.8, r * 0.92, "portal", 58, -twist * 0.8);
    ring(world, state, y, r * 0.72, "spellWitch", 48, twist * 1.15);
    ring(world, state, state.centerY + 5.2 * ease, Math.max(0.5, r * 0.34), "portal", 36, -twist * 1.6);

    spawnFx(world, "portal", state.centerX, state.centerY + 1.2, state.centerZ, 22, r * 0.05, 0.55, r * 0.05, 0.09);
    spawnFx(world, "spellWitch", state.centerX, state.centerY + 2.2, state.centerZ, 12, r * 0.03, 0.45, r * 0.03, 0.05);

    if (state.tick === 2)
    {
        play(world, "minecraft:block.beacon.activate", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.58);
        play(world, "minecraft:block.enchantment_table.use", state.centerX, state.centerY + 1.0, state.centerZ, 1.2, 0.45);
    }
    else if (state.tick === 9)
    {
        play(world, "minecraft:block.portal.travel", state.centerX, state.centerY + 1.0, state.centerZ, 1.6, 0.65);
        play(world, "minecraft:entity.evocation_illager.prepare_attack", state.centerX, state.centerY + 1.0, state.centerZ, 1.3, 0.55);
    }
    else if (state.tick === 18)
    {
        play(world, "minecraft:entity.lightning.thunder", state.centerX, state.centerY + 1.0, state.centerZ, 0.9, 1.35);
        play(world, "minecraft:entity.elder_guardian.curse", state.centerX, state.centerY + 1.0, state.centerZ, 1.4, 0.72);
    }
    else if (state.tick === 30)
    {
        play(world, "minecraft:block.end_portal.spawn", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.88);
        play(world, "minecraft:block.beacon.power_select", state.centerX, state.centerY + 1.0, state.centerZ, 1.2, 0.7);
    }
}

function endBurst(world, state)
{
    ring(world, state, state.centerY + 0.35, state.radius * 1.05, "fireworksSpark", 80, 0);
    ring(world, state, state.centerY + 2.1, state.radius * 0.88, "portal", 64, 0.7);
    ring(world, state, state.centerY + 4.2, state.radius * 0.48, "spellWitch", 44, -0.7);
    spawnFx(world, "smoke", state.centerX, state.centerY + 1.2, state.centerZ, 120, state.radius * 0.24, 1.0, state.radius * 0.24, 0.06);
    spawnFx(world, "fireworksSpark", state.centerX, state.centerY + 2.0, state.centerZ, 95, state.radius * 0.18, 0.9, state.radius * 0.18, 0.08);
    play(world, "minecraft:block.glass.break", state.centerX, state.centerY + 1.0, state.centerZ, 2.4, 0.55);
    play(world, "minecraft:block.portal.travel", state.centerX, state.centerY + 1.0, state.centerZ, 1.5, 0.45);
    play(world, "minecraft:entity.endermen.teleport", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.45);
}

function drawBreaking(world, state)
{
    var p = Math.min(1.0, state.breakTick / BREAK_TICKS);
    var inv = 1.0 - p;
    var twist = state.breakTick * 0.7;
    var base = Math.max(0.3, state.radius * inv);

    ring(world, state, state.centerY + 0.25 + p * 0.4, state.radius * (1.04 + p * 0.18), "fireworksSpark", 72, twist);
    ring(world, state, state.centerY + 2.0 + p * 0.8, Math.max(0.5, base * 0.92), "portal", 56, -twist * 1.2);
    ring(world, state, state.centerY + 4.5 - p * 1.2, Math.max(0.4, base * 0.5), "spellWitch", 42, twist * 1.6);

    for (var i = 0; i < 20; i++)
    {
        var a = (i / 20) * Math.PI * 2 + twist;
        var r = state.radius * (0.35 + (i % 5) * 0.14 + p * 0.45);
        var x = state.centerX + Math.cos(a) * r;
        var y = state.centerY + 0.7 + (i % 6) * 0.65 * inv;
        var z = state.centerZ + Math.sin(a) * r;
        spawnFx(world, "smoke", x, y, z, 1, 0.08, 0.1, 0.08, 0.025);
        spawnFx(world, "fireworksSpark", x, y + 0.2, z, 1, 0.03, 0.05, 0.03, 0.05);
    }

    if (state.breakTick === 1)
    {
        play(world, "minecraft:block.glass.break", state.centerX, state.centerY + 1.0, state.centerZ, 2.6, 0.52);
        play(world, "minecraft:entity.elder_guardian.curse", state.centerX, state.centerY + 1.0, state.centerZ, 1.3, 0.42);
    }
    else if (state.breakTick === 10)
    {
        play(world, "minecraft:block.beacon.deactivate", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.6);
        play(world, "minecraft:entity.enderdragon.flap", state.centerX, state.centerY + 1.0, state.centerZ, 1.1, 0.7);
    }
    else if (state.breakTick === 20)
    {
        play(world, "minecraft:entity.generic.explode", state.centerX, state.centerY + 1.0, state.centerZ, 1.4, 0.7);
        play(world, "minecraft:block.portal.trigger", state.centerX, state.centerY + 1.0, state.centerZ, 1.4, 0.35);
    }
}

function keepInside(entity, state)
{
    var pos = entity.getPosition();
    var d = horizontalDistance(pos, state);
    var max = state.radius - 1.0;
    var y = pos.y;

    if (Math.abs(pos.y - state.centerY) > 5.0)
    {
        y = state.centerY;
    }

    if (d <= max && y === pos.y) return;

    var dx = pos.x - state.centerX;
    var dz = pos.z - state.centerZ;
    if (d < 0.01)
    {
        dx = 1.0;
        dz = 0.0;
        d = 1.0;
    }

    var x = state.centerX + (dx / d) * max;
    var z = state.centerZ + (dz / d) * max;
    entity.setPosition(x, y, z);
}

function forceIntoDomain(c, entity, state, anchor)
{
    if (!entity) return;

    try
    {
        if (anchor && entity.getDimension && entity.getDimension() !== state.dimension)
        {
            c.executeCommand("/tp " + entity.getName() + " " + anchor.getName());
        }
    }
    catch (e1) {}

    try
    {
        entity.unlockPosition();
    }
    catch (e2) {}

    try
    {
        entity.setPosition(state.centerX, state.centerY, state.centerZ);
    }
    catch (e3) {}

    try
    {
        entity.setMotion(0, 0, 0);
    }
    catch (e4) {}
}

function keepTargetTrapped(c, target, state, owner)
{
    if (!target) return;

    try
    {
        if (target.getDimension && target.getDimension() !== state.dimension)
        {
            forceIntoDomain(c, target, state, owner);
            return;
        }
    }
    catch (e1) {}

    var pos = target.getPosition();
    if (horizontalDistance(pos, state) > state.radius - 1.0 || Math.abs(pos.y - state.centerY) > 5.0)
    {
        forceIntoDomain(c, target, state, owner);
        if (state.tick % 10 === 0)
        {
            target.send(TAG + "\u00a7cKacamazsin.");
        }
        return;
    }

    keepInside(target, state);
}

function isNearCallRange(player, state)
{
    if (!player || !state) return false;

    try
    {
        if (player.getDimension && player.getDimension() !== state.dimension) return false;
    }
    catch (e1) {}

    try
    {
        var pos = player.getPosition();
        return horizontalDistance(pos, state) <= state.radius + CALL_RANGE
            && Math.abs(pos.y - state.centerY) <= 12.0;
    }
    catch (e2) {}

    return false;
}

function collectCallablePlayers(c, state)
{
    var names = [];
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < listSize(players); i++)
    {
        var p = listGet(players, i);
        if (!p || !p.isPlayer || !p.isPlayer() || !p.getName) continue;

        var name = p.getName();
        if (name === OWNER || name === state.targetName) continue;
        if (isSpectator(p)) continue;
        if (!isNearCallRange(p, state)) continue;

        names.push(name);
    }

    try { names.sort(); } catch (e) {}
    return names;
}

function placeOnSide(c, player, state, side, owner, target)
{
    if (!player) return;

    var anchor = side === "ally" ? owner : target;
    if (!anchor) anchor = owner;

    try
    {
        if (player.getDimension && player.getDimension() !== state.dimension)
        {
            forceIntoDomain(c, player, state, anchor);
        }
    }
    catch (e1) {}

    try
    {
        var ap = anchor.getPosition();
        var dx = ap.x - state.centerX;
        var dz = ap.z - state.centerZ;
        var len = Math.sqrt(dx * dx + dz * dz);

        if (len < 0.01)
        {
            dx = 1.0;
            dz = 0.0;
            len = 1.0;
        }

        var px = -dz / len;
        var pz = dx / len;
        var list = side === "ally" ? state.allyNames : state.enemyNames;
        var index = 0;
        var playerName = player.getName();

        for (var i = 0; i < list.length; i++)
        {
            if (list[i] === playerName)
            {
                index = i;
                break;
            }
        }

        var sign = index % 2 === 0 ? 1.0 : -1.0;
        var offset = 1.45 + Math.floor(index / 2) * 1.1;
        var x = ap.x + px * sign * offset;
        var z = ap.z + pz * sign * offset;

        player.setPosition(x, state.centerY, z);
        keepInside(player, state);
        try { player.setMotion(0, 0, 0); } catch (e2) {}
    }
    catch (e3)
    {
        forceIntoDomain(c, player, state, anchor);
    }
}

function enforceAllyInDomain(c, ally, state, owner, target)
{
    if (!ally) return;

    saveSideOriginalMorph(ally, state, "ally");
    stopSpectator(ally, state);

    try
    {
        if (ally.getDimension && ally.getDimension() !== state.dimension)
        {
            forceIntoDomain(c, ally, state, owner);
            placeOnSide(c, ally, state, "ally", owner, target);
        }
    }
    catch (e1) {}

    try
    {
        var pos = ally.getPosition();
        if (horizontalDistance(pos, state) > state.radius - 1.0 || Math.abs(pos.y - state.centerY) > 5.0)
        {
            placeOnSide(c, ally, state, "ally", owner, target);
        }
        else
        {
            keepInside(ally, state);
        }
    }
    catch (e2) {}

    protectAlly(c, ally, state);
}

function enforceEnemyInDomain(c, enemy, state, owner, target)
{
    if (!enemy) return;

    saveSideOriginalMorph(enemy, state, "enemy");

    try
    {
        if (enemy.getDimension && enemy.getDimension() !== state.dimension)
        {
            forceIntoDomain(c, enemy, state, target || owner);
            placeOnSide(c, enemy, state, "enemy", owner, target);
        }
    }
    catch (e1) {}

    keepTargetTrapped(c, enemy, state, target || owner);
    stopSpectator(enemy, state);
}

function restoreSideListMorphs(c, state, side)
{
    var list = side === "ally" ? state.allyNames : state.enemyNames;
    if (!list) return;

    for (var i = 0; i < list.length; i++)
    {
        var name = list[i];
        var p = findPlayer(c, name);
        if (p) restoreSideOriginalMorph(p, state, side);
        forgetSideOriginalMorph(name, state, side);
    }
}

function pushOut(entity, state)
{
    var pos = entity.getPosition();
    var d = horizontalDistance(pos, state);
    if (d >= state.radius + 1.2) return;

    var dx = pos.x - state.centerX;
    var dz = pos.z - state.centerZ;
    if (d < 0.01)
    {
        dx = 1.0;
        dz = 0.0;
        d = 1.0;
    }

    var x = state.centerX + (dx / d) * (state.radius + 2.4);
    var z = state.centerZ + (dz / d) * (state.radius + 2.4);
    entity.setPosition(x, pos.y, z);

    try
    {
        entity.send(TAG + "\u00a77Alan seni reddetti.");
    }
    catch (e) {}
}

function startDomain(c, owner)
{
    var old = loadState();
    if (old.active)
    {
        owner.send(TAG + "\u00a7eSorgu zaten acik. Bitirmek icin \u00a7fKiril!\u00a7e yaz.");
        return;
    }
    if (old.breaking)
    {
        owner.send(TAG + "\u00a77Sorgu kiriliyor. Bir an bekle.");
        return;
    }

    var target = getRayEntity(owner, RAY_RANGE);
    if (!target || !target.isPlayer || !target.isPlayer())
    {
        owner.send(TAG + "\u00a7eBir oyuncuya bakip \u00a7fSorgula!\u00a7e yaz.");
        return;
    }

    if (target.isSame && target.isSame(owner))
    {
        owner.send(TAG + "\u00a7eKendinle sorgu acamazsin.");
        return;
    }

    if (isSpectator(target))
    {
        owner.send(TAG + "\u00a7eSpectator modundaki oyuncular sorguya alinamaz.");
        return;
    }

    var op = owner.getPosition();
    var tp = target.getPosition();

    var s = defaultState();
    s.ownerVanished = old.ownerVanished === true;
    s.ownerVanishRunId = old.ownerVanishRunId || 0;
    s.ownerVanishOriginalMorphNbt = old.ownerVanishOriginalMorphNbt || "";
    s.ownerVanishOriginalHadMorph = old.ownerVanishOriginalHadMorph === true;
    s.ownerVanishGhostMorphNbt = old.ownerVanishGhostMorphNbt || "";
    s.ownerVanishTick = old.ownerVanishTick || 0;

    s.active = true;
    s.runId = Date.now();
    s.owner = OWNER;
    s.targetName = target.getName();
    s.targetUuid = uuidOf(target);
    s.dimension = owner.getDimension();
    s.centerX = (op.x + tp.x) / 2.0;
    s.centerY = Math.min(op.y, tp.y);
    s.centerZ = (op.z + tp.z) / 2.0;
    s.radius = RADIUS;
    if (s.ownerVanished)
    {
        s.ownerMorphNbt = s.ownerVanishOriginalMorphNbt;
        s.ownerHadMorph = s.ownerVanishOriginalHadMorph;
    }
    else
    {
        s.ownerMorphNbt = morphNbtText(owner);
        s.ownerHadMorph = s.ownerMorphNbt !== "";
    }
    s.targetOriginalMorphNbt = morphNbtText(target);
    s.targetOriginalHadMorph = s.targetOriginalMorphNbt !== "";
    s.targetMorphLocked = false;
    s.targetMorphNbt = "";

    try
    {
        s.ownerHp = owner.getHp();
        s.ownerMaxHp = owner.getMaxHp();
    }
    catch (e) {}

    saveState(s);
    startBurst(c.getWorld(), s);
    protectOwner(c, owner, s);
    saveState(s);

    owner.send(BAR);
    owner.send(TAG + "\u00a7dSorgu acildi. \u00a77Hedef: \u00a7f" + s.targetName);
    owner.send("\u00a78» \u00a77Soru menusu icin \u00a7fCevap!\u00a77 yaz.");
    owner.send(BAR);
    target.send(BAR);
    target.send("\u00a75\u00a7lSORGULANIYORSUN");
    target.send("\u00a78» \u00a7d" + ownerName() + " \u00a77seni dis dunya bagindan kopardi.");
    target.send("\u00a78» \u00a77Soru geldiginde cevabini normal chat'e yaz.");
    target.send(BAR);

    c.scheduleScript("domainLoop", LOOP_TICKS);
}

function stopDomain(c, owner, reason)
{
    var s = loadState();
    if (!s.active)
    {
        if (owner && s.breaking) owner.send(TAG + "\u00a77Sorgu zaten kiriliyor.");
        else if (owner) owner.send(TAG + "\u00a77Aktif sorgu yok.");
        return;
    }

    s.active = false;
    s.breaking = true;
    s.breakTick = 0;
    saveState(s);

    try
    {
        endBurst(c.getWorld(), s);
    }
    catch (e1) {}

    var target = findPlayer(c, s.targetName);
    if (target) restoreTargetOriginalMorph(target, s);
    restoreSideListMorphs(c, s, "ally");
    restoreSideListMorphs(c, s, "enemy");
    s.targetMorphLocked = false;
    s.targetMorphNbt = "";
    s.allyNames = [];
    s.enemyNames = [];
    s.allyMorphs = {};
    s.allyHadMorphs = {};
    s.enemyMorphs = {};
    s.enemyHadMorphs = {};
    saveState(s);

    if (owner) owner.send(TAG + "\u00a7fKiril!\u00a77 Sorgu kapandi.");
    if (target) target.send(TAG + "\u00a77Bag koptu. Sorgu kapandi.");

    c.scheduleScript("breakLoop", 1);
}

function sendQuestion(c, owner, question)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce bir hedefe bakip \u00a7fSorgula!\u00a7e yaz.");
        return;
    }

    var target = findPlayer(c, s.targetName);
    if (!target)
    {
        owner.send(TAG + "\u00a7cHedef oyunda degil.");
        return;
    }

    question = trim(question);
    if (question.length === 0)
    {
        owner.send(TAG + "\u00a7eBos soru gonderilmedi.");
        return;
    }

    s.question = question;
    s.waiting = true;
    s.lastAnswer = "";
    s.lastAnswerBy = "";
    saveState(s);

    owner.send(BAR);
    owner.send(TAG + "\u00a7dSoru gonderildi.");
    owner.send("\u00a78» \u00a77Hedef: \u00a7f" + target.getName());
    owner.send("\u00a78» \u00a77Soru: \u00a7f" + question);
    owner.send(BAR);

    target.send(BAR);
    target.send("\u00a75\u00a7lSORGU");
    target.send("\u00a78» \u00a77Sorgucu: \u00a7f" + ownerName());
    target.send("\u00a78» \u00a77Soru: \u00a7f" + question);
    target.send("\u00a74\u00a7lUYARI: \u00a7cYanlis cevapta efsanen cekilecek.");
    target.send("\u00a78» \u00a77Cevabini normal chat'e yaz.");
    target.send(BAR);

    try
    {
        target.getWorld().playSound("minecraft:entity.elder_guardian.curse", target.getPosition().x, target.getPosition().y + 1.0, target.getPosition().z, 1.0, 0.8);
    }
    catch (e) {}
}

function acceptAnswer(c, target, raw)
{
    var s = loadState();
    if (!s.active) return false;
    if (target.getName() !== s.targetName) return false;
    if (!s.waiting) return false;

    var answer = trim(raw);
    if (answer.length === 0) return false;

    safeCancel(c);

    s.lastAnswer = answer;
    s.lastAnswerBy = target.getName();
    s.waiting = false;
    s.answerCount++;

    s.answers.push({
        by: target.getName(),
        text: answer,
        tick: s.tick
    });

    while (s.answers.length > MAX_ANSWERS)
    {
        s.answers.shift();
    }

    saveState(s);

    var owner = findPlayer(c, OWNER);
    if (owner)
    {
        owner.send(BAR);
        owner.send("\u00a75\u00a7lSORGULANAN CEVAP");
        owner.send("\u00a78» \u00a77Hedef: \u00a7f" + target.getName());
        if (s.question && s.question.length > 0)
        {
            owner.send("\u00a78» \u00a77Soru: \u00a7f" + s.question);
        }
        owner.send("\u00a78» \u00a7dCevap:");
        owner.send("\u00a7f" + answer);
        owner.send("\u00a78» \u00a77Inceledikten sonra \u00a7fKiril!\u00a77 yaz.");
        owner.send(BAR);
    }

    target.send(TAG + "\u00a77Cevabin alindi. \u00a7f" + ownerName() + "\u00a77 inceliyor.");
    return true;
}

function openQuestionMenu(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce \u00a7fSorgula!\u00a7e ile sorgu ac.");
        return;
    }

    var ui = mappet.createUI(c, "questionHandler").background();

    ui.label("\u00a75\u00a7lSORGU")
        .rx(0.5).y(22).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);

    ui.label("\u00a77Hedef: \u00a7f" + s.targetName)
        .rx(0.5).y(42).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.textbox(s.question || "", 512).id("question")
        .rx(0.5).y(68).wh(250, 22).anchorX(0.5)
        .tooltip("Hedefe gidecek soruyu yaz.");

    ui.button("\u00a7dSoruyu Gonder").id("send")
        .rx(0.5).y(98).wh(120, 22).anchorX(0.5);

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(126).wh(120, 22).anchorX(0.5);

    var last = s.lastAnswer && s.lastAnswer.length > 0 ? s.lastAnswer : "Henuz cevap yok.";
    if (last.length > 54) last = last.substring(0, 54) + "...";

    ui.label("\u00a77Son cevap: \u00a7f" + last)
        .rx(0.5).y(160).w(270).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xcfcfff);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function getDataString(data, key, fallback)
{
    try
    {
        if (data && data.has && data.has(key)) return data.getString(key);
    }
    catch (e1) {}

    return fallback;
}

function questionHandler(c)
{
    var owner = getPlayer(c);
    if (!isOwner(owner)) return;

    var ctx = owner.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    if (last === "close" || last === "x")
    {
        owner.closeUI();
        return;
    }

    if (last === "send")
    {
        var data = ctx.getData();
        var question = getDataString(data, "question", "");
        sendQuestion(c, owner, question);
        owner.closeUI();
    }
}

function bondFx(c, target)
{
    if (!target) return;

    try
    {
        var world = target.getWorld ? target.getWorld() : c.getWorld();
        var pos = target.getPosition();
        spawnFx(world, "spellWitch", pos.x, pos.y + 1.1, pos.z, 55, 0.35, 0.55, 0.35, 0.05);
        spawnFx(world, "portal", pos.x, pos.y + 1.0, pos.z, 34, 0.22, 0.45, 0.22, 0.04);
        play(world, "minecraft:entity.evocation_illager.cast_spell", pos.x, pos.y + 1.0, pos.z, 1.0, 0.65);
        play(world, "minecraft:entity.elder_guardian.curse", pos.x, pos.y + 1.0, pos.z, 0.7, 1.15);
    }
    catch (e) {}
}

function sendBondManipulation(c, owner, bondName)
{
    bondName = trim(bondName);
    if (bondName.length === 0)
    {
        owner.send(TAG + "\u00a7eKullanim: \u00a7f!Bag isim");
        return;
    }

    var target = getLookedBondTarget(owner, RAY_RANGE);
    if (!target)
    {
        owner.send(TAG + "\u00a7eBir oyuncuya bakip \u00a7f!Bag " + bondName + "\u00a7e yaz.");
        return;
    }

    target.send(BAR);
    target.send("\u00a75\u00a7lBa\u011f Manip\u00fclasyonu");
    target.send("\u00a7d\u00dczerinde Ba\u011f Manip\u00fclasyonu G\u00fcc\u00fc Kullan\u0131ld\u0131;");
    target.send("\u00a77Art\u0131k \u00a7f" + ownerName() + "\u00a77 Senin \u0130\u00e7in \u00a7f" + bondName + "\u00a77 Gibidir.");
    target.send("\u00a7f" + bondName + "\u00a77 \u0130le Olan Ba\u011f\u0131n An\u0131lar\u0131n Hepsi Art\u0131k \u00a7f" + ownerName() + "\u00a77 \u0130\u00e7in Ge\u00e7erlidir.");
    target.send("\u00a7f" + bondName + "\u00a77 \u0130le Ba\u011f\u0131n Kalmad\u0131");
    target.send("\u00a74[Herkese \u0130\u015fler Uymak Zorundas\u0131n]");
    target.send(BAR);

    owner.send(BAR);
    owner.send("\u00a75\u00a7lG\u00d6NDER\u0130LEN BA\u011e MESAJI");
    owner.send("\u00a78\u00bb \u00a77Hedef: \u00a7f" + target.getName());
    owner.send("\u00a7d\u00dczerinde Ba\u011f Manip\u00fclasyonu G\u00fcc\u00fc Kullan\u0131ld\u0131;");
    owner.send("\u00a77Art\u0131k \u00a7f" + ownerName() + "\u00a77 Senin \u0130\u00e7in \u00a7f" + bondName + "\u00a77 Gibidir.");
    owner.send("\u00a7f" + bondName + "\u00a77 \u0130le Olan Ba\u011f\u0131n An\u0131lar\u0131n Hepsi Art\u0131k \u00a7f" + ownerName() + "\u00a77 \u0130\u00e7in Ge\u00e7erlidir.");
    owner.send("\u00a7f" + bondName + "\u00a77 \u0130le Ba\u011f\u0131n Kalmad\u0131");
    owner.send("\u00a74[Herkese \u0130\u015fler Uymak Zorundas\u0131n]");
    owner.send(BAR);
    bondFx(c, target);
}

function saveCustomBondDraft(target)
{
    mappet.set(BOND_UI_KEY, JSON.stringify({
        targetName: target.getName(),
        targetUuid: uuidOf(target)
    }));
}

function loadCustomBondDraft()
{
    try
    {
        var raw = mappet.get(BOND_UI_KEY);
        if (!raw) return null;

        var draft = JSON.parse(String(raw));
        if (!draft) return null;
        if (!draft.targetName) draft.targetName = "";
        if (!draft.targetUuid) draft.targetUuid = "";
        return draft;
    }
    catch (e) {}

    return null;
}

function clearCustomBondDraft()
{
    try { mappet.set(BOND_UI_KEY, ""); } catch (e) {}
}

function openCustomBondMenu(c, owner)
{
    var target = getCustomBondTarget(c, owner);
    if (!target)
    {
        owner.send(TAG + "\u00a7e15 blok icinde bir oyuncuya bakip \u00a7f!OzelBag\u00a7e yaz.");
        return;
    }

    saveCustomBondDraft(target);

    var ui = mappet.createUI(c, "customBondHandler").background();

    ui.label("\u00a75\u00a7lBA\u011e MAN\u0130P\u00dcLASYONU")
        .rx(0.5).y(18).w(300).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);

    ui.label("\u00a77Hedef: \u00a7f" + target.getName())
        .rx(0.5).y(40).w(320).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.textbox("", 1024).id("bond_message")
        .rx(0.5).y(66).wh(300, 22).anchorX(0.5)
        .tooltip("Hedefe Bag Manipulasyonu basligi altinda gidecek mesaj.");

    ui.button("\u00a7dMesaji Gonder").id("send")
        .rx(0.5).y(96).wh(138, 22).anchorX(0.5);

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(124).wh(138, 22).anchorX(0.5);

    ui.label("\u00a78Mesaj hedefe \u00a7fBag Manipulasyonu:\u00a78 basligi ile gider.")
        .rx(0.5).y(158).w(320).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x888899);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function sendCustomBondMessage(c, owner, message)
{
    var draft = loadCustomBondDraft();
    if (!draft || draft.targetName.length === 0)
    {
        owner.send(TAG + "\u00a7cOzel bag hedefi kayboldu. Komutu tekrar yaz.");
        return;
    }

    message = trim(message);
    if (message.length === 0)
    {
        owner.send(TAG + "\u00a7eBos bag mesaji gonderilmedi.");
        return;
    }

    var target = findPlayer(c, draft.targetName);
    if (!target)
    {
        owner.send(TAG + "\u00a7cHedef oyunda degil: \u00a7f" + draft.targetName);
        return;
    }

    target.send(BAR);
    target.send("\u00a75\u00a7lBa\u011f Manip\u00fclasyonu:");
    target.send("\u00a7f" + message);
    target.send(BAR);

    owner.send(BAR);
    owner.send("\u00a75\u00a7lG\u00d6NDER\u0130LEN \u00d6ZEL BA\u011e");
    owner.send("\u00a78\u00bb \u00a77Hedef: \u00a7f" + target.getName());
    owner.send("\u00a7f" + message);
    owner.send(BAR);
    clearCustomBondDraft();
    bondFx(c, target);
}

function customBondHandler(c)
{
    var owner = getPlayer(c);
    if (!isOwner(owner)) return;

    var ctx = owner.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    if (last === "close" || last === "x")
    {
        clearCustomBondDraft();
        owner.closeUI();
        return;
    }

    if (last === "send")
    {
        var data = ctx.getData();
        sendCustomBondMessage(c, owner, getDataString(data, "bond_message", ""));
        owner.closeUI();
    }
}

function openMorphMenu(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce \u00a7fSorgula!\u00a7e ile sorgu ac.");
        return;
    }

    var saved = s.targetMorphNbt && s.targetMorphNbt.length > 0
        ? s.targetMorphNbt
        : '{Name:"blockbuster.alex"}';

    var ui = mappet.createUI(c, "morphHandler").background();

    ui.label("\u00a75\u00a7lDEGISIM")
        .rx(0.5).y(18).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);

    ui.label("\u00a77Hedef: \u00a7f" + s.targetName)
        .rx(0.5).y(38).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.textbox(saved, 8192).id("morph_nbt")
        .rx(0.5).y(62).wh(300, 22).anchorX(0.5)
        .tooltip("Hedefe basilacak morph NBT. Ornek: {Name:\"blockbuster.alex\"}");

    ui.button("\u00a7dMorphu Bas").id("apply")
        .rx(0.5).y(92).wh(138, 22).anchorX(0.5);

    ui.button("\u00a7bBenim Morphum").id("copy_owner")
        .rx(0.5).y(120).wh(138, 22).anchorX(0.5)
        .tooltip("Aeon'un mevcut morphunu hedefe basar.");

    ui.button("\u00a7cKilidi Kaldir").id("clear_lock")
        .rx(0.5).y(148).wh(138, 22).anchorX(0.5)
        .tooltip("Hedefin morph kilidini kaldirir ve eski morphunu geri verir.");

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(176).wh(138, 22).anchorX(0.5);

    ui.label(s.targetMorphLocked ? "\u00a7cMorph kilidi aktif." : "\u00a77Morph kilidi kapali.")
        .rx(0.5).y(208).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(s.targetMorphLocked ? 0xff7777 : 0xaaaabb);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function setTargetMorphLock(c, owner, morphNbt, sourceLabel)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eAktif sorgu yok.");
        return;
    }

    var target = findPlayer(c, s.targetName);
    if (!target)
    {
        owner.send(TAG + "\u00a7cHedef oyunda degil.");
        return;
    }

    morphNbt = trim(morphNbt);
    if (morphNbt.length === 0)
    {
        owner.send(TAG + "\u00a7eMorph NBT bos.");
        return;
    }

    if (!applyTargetMorph(target, morphNbt))
    {
        owner.send(TAG + "\u00a7cMorph uygulanamadi. NBT formatini kontrol et.");
        return;
    }

    s.targetMorphLocked = true;
    s.targetMorphNbt = morphNbt;

    for (var i = 0; i < s.enemyNames.length; i++)
    {
        var enemy = findPlayer(c, s.enemyNames[i]);
        if (!enemy) continue;

        saveSideOriginalMorph(enemy, s, "enemy");
        applyTargetMorph(enemy, morphNbt);
        stopSpectator(enemy, s);
    }

    saveState(s);

    owner.send(TAG + "\u00a7d" + target.getName() + " \u00a77morph kilidine alindi. \u00a78(" + sourceLabel + ")");
    target.send(TAG + "\u00a75Degisim tamamlandi. \u00a77Bu sorguda kendi morphuna gecemezsin.");

    try
    {
        target.getWorld().playSound("minecraft:entity.evocation_illager.cast_spell", target.getPosition().x, target.getPosition().y + 1.0, target.getPosition().z, 1.0, 0.75);
    }
    catch (e) {}
}

function clearTargetMorphLock(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eAktif sorgu yok.");
        return;
    }

    var target = findPlayer(c, s.targetName);
    if (target)
    {
        restoreTargetOriginalMorph(target, s);
        target.send(TAG + "\u00a77Morph kilidi kaldirildi.");
    }

    restoreSideListMorphs(c, s, "enemy");
    s.targetMorphLocked = false;
    s.targetMorphNbt = "";
    saveState(s);

    owner.send(TAG + "\u00a77Morph kilidi kaldirildi.");
}

function morphHandler(c)
{
    var owner = getPlayer(c);
    if (!isOwner(owner)) return;

    var ctx = owner.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    if (last === "close" || last === "x")
    {
        owner.closeUI();
        return;
    }

    if (last === "apply")
    {
        var data = ctx.getData();
        setTargetMorphLock(c, owner, getDataString(data, "morph_nbt", ""), "NBT");
        owner.closeUI();
    }
    else if (last === "copy_owner")
    {
        var nbt = morphNbtText(owner);
        if (nbt === "")
        {
            owner.send(TAG + "\u00a7eUzerinde morph yok.");
            return;
        }

        setTargetMorphLock(c, owner, nbt, "Aeon morphu");
        owner.closeUI();
    }
    else if (last === "clear_lock")
    {
        clearTargetMorphLock(c, owner);
        owner.closeUI();
    }
}

function openCallMenu(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce \u00a7fSorgula!\u00a7e ile sorgu ac.");
        return;
    }

    var names = collectCallablePlayers(c, s);
    if (names.length === 0)
    {
        owner.send(TAG + "\u00a7eAlanin 15 blok yakininda cagrilacak oyuncu yok.");
        return;
    }

    var ui = mappet.createUI(c, "callHandler").background();

    ui.label("\u00a75\u00a7lCAGIR")
        .rx(0.5).y(18).w(280).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);

    ui.label("\u00a77Yakin oyuncu sec: \u00a7f" + names.length + "\u00a78 / \u00a7715 blok")
        .rx(0.5).y(38).w(300).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.stringList(names, 0).id("call_name")
        .rx(0.5).y(58).wh(250, 86).anchorX(0.5);

    ui.button("\u00a7dBenim Taraf").id("ally")
        .rx(0.5, -72).y(154).wh(132, 22).anchorX(0.5)
        .tooltip("Hasar, kotu efekt ve morph denemeleri iptal edilir.");

    ui.button("\u00a7cKarsi Taraf").id("enemy")
        .rx(0.5, 72).y(154).wh(132, 22).anchorX(0.5)
        .tooltip("Hedef gibi alana kilitlenir; spectator ve morph kacisi engellenir.");

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(184).wh(118, 22).anchorX(0.5);

    ui.label("\u00a78Benim taraf: koruma.  Karsi taraf: hedef kurallari.")
        .rx(0.5).y(216).w(310).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x888899);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function callPlayerToSide(c, owner, playerName, side)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eAktif sorgu yok.");
        return;
    }

    playerName = trim(playerName);
    if (playerName.length === 0)
    {
        owner.send(TAG + "\u00a7eBir oyuncu sec.");
        return;
    }

    var p = findPlayer(c, playerName);
    if (!p)
    {
        owner.send(TAG + "\u00a7cOyuncu bulunamadi: \u00a7f" + playerName);
        return;
    }

    if (playerName === OWNER || playerName === s.targetName)
    {
        owner.send(TAG + "\u00a7eBu oyuncu zaten sorgunun ana tarafinda.");
        return;
    }

    if (isSpectator(p))
    {
        owner.send(TAG + "\u00a7eSpectator modundaki oyuncular sorguya cagrilamaz.");
        return;
    }

    if (!isNearCallRange(p, s))
    {
        owner.send(TAG + "\u00a7e" + playerName + " \u00a77alanin 15 blok yakininda degil.");
        return;
    }

    var target = findPlayer(c, s.targetName);

    if (side === "ally")
    {
        if (isEnemyName(playerName, s))
        {
            restoreSideOriginalMorph(p, s, "enemy");
            forgetSideOriginalMorph(playerName, s, "enemy");
        }

        s.enemyNames = removeName(s.enemyNames, playerName);
        saveSideOriginalMorph(p, s, "ally");
        s.allyNames = addName(s.allyNames, playerName);
        saveState(s);

        placeOnSide(c, p, s, "ally", owner, target);
        protectAlly(c, p, s);

        owner.send(TAG + "\u00a7d" + playerName + " \u00a77senin tarafina cekildi.");
        p.send(TAG + "\u00a7d" + ownerName() + " \u00a77tarafina cekildin. Hasar ve morph baskisi islemez.");
    }
    else
    {
        if (isAllyName(playerName, s))
        {
            restoreSideOriginalMorph(p, s, "ally");
            forgetSideOriginalMorph(playerName, s, "ally");
        }

        s.allyNames = removeName(s.allyNames, playerName);
        saveSideOriginalMorph(p, s, "enemy");
        s.enemyNames = addName(s.enemyNames, playerName);
        saveState(s);

        placeOnSide(c, p, s, "enemy", owner, target);
        stopSpectator(p, s);
        enforceTargetMorphLock(p, s);

        owner.send(TAG + "\u00a7c" + playerName + " \u00a77karsi tarafa cekildi.");
        p.send(TAG + "\u00a7cSorgunun karsi tarafina cekildin. \u00a77Hedef kurallari sana da isler.");
    }

    try
    {
        spawnFx(c.getWorld(), "portal", p.getPosition().x, p.getPosition().y + 1.0, p.getPosition().z, 60, 0.25, 0.55, 0.25, 0.08);
        spawnFx(c.getWorld(), "spellWitch", p.getPosition().x, p.getPosition().y + 1.2, p.getPosition().z, 30, 0.18, 0.35, 0.18, 0.05);
        play(c.getWorld(), "minecraft:entity.endermen.teleport", p.getPosition().x, p.getPosition().y + 1.0, p.getPosition().z, 1.3, side === "ally" ? 0.72 : 0.48);
        play(c.getWorld(), "minecraft:block.portal.trigger", s.centerX, s.centerY + 1.0, s.centerZ, 0.9, side === "ally" ? 0.8 : 0.55);
    }
    catch (e) {}

    saveState(s);
}

function callHandler(c)
{
    var owner = getPlayer(c);
    if (!isOwner(owner)) return;

    var ctx = owner.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    if (last === "close" || last === "x")
    {
        owner.closeUI();
        return;
    }

    if (last === "ally" || last === "enemy")
    {
        var data = ctx.getData();
        var playerName = getDataString(data, "call_name", "");
        callPlayerToSide(c, owner, playerName, last);
        owner.closeUI();
    }
}

function damage(c) { forceOwnerProtectionEvent(c); }
function damaged(c) { forceOwnerProtectionEvent(c); }
function hurt(c) { forceOwnerProtectionEvent(c); }
function attack(c) { handleProtectionEvent(c); }
function attacked(c) { forceOwnerProtectionEvent(c); }
function potion(c) { forceOwnerProtectionEvent(c); }
function effect(c) { forceOwnerProtectionEvent(c); }
function morph(c) { if (!handleProtectedMorphEvent(c)) forceTargetMorphEvent(c); }
function morphed(c) { if (!handleProtectedMorphEvent(c)) forceTargetMorphEvent(c); }
function morphChanged(c) { if (!handleProtectedMorphEvent(c)) forceTargetMorphEvent(c); }
function changedMorph(c) { if (!handleProtectedMorphEvent(c)) forceTargetMorphEvent(c); }
function gameMode(c) { forceTargetMorphEvent(c); }
function gamemode(c) { forceTargetMorphEvent(c); }
function spectator(c) { forceTargetMorphEvent(c); }
function morphIzin(c) { openOwnerMorphPermit(c, getPlayer(c)); }
function morphPermit(c) { openOwnerMorphPermit(c, getPlayer(c)); }
function allowMorph(c) { openOwnerMorphPermit(c, getPlayer(c)); }
function morphKey(c) { openOwnerMorphPermit(c, getPlayer(c)); }

function breakLoop(c)
{
    var s = loadState();
    if (!s.breaking) return;

    s.breakTick++;

    try
    {
        drawBreaking(c.getWorld(), s);
    }
    catch (e) {}

    if (s.breakTick >= BREAK_TICKS)
    {
        try
        {
            spawnFx(c.getWorld(), "smoke", s.centerX, s.centerY + 1.4, s.centerZ, 70, s.radius * 0.14, 0.6, s.radius * 0.14, 0.04);
            play(c.getWorld(), "minecraft:block.fire.extinguish", s.centerX, s.centerY + 1.0, s.centerZ, 1.2, 0.55);
        }
        catch (e2) {}

        s.breaking = false;
        s.breakTick = 0;
        saveState(s);
        return;
    }

    saveState(s);
    c.scheduleScript("breakLoop", 1);
}

function domainLoop(c)
{
    var s = loadState();
    if (!s.active) return;

    var owner = findPlayer(c, OWNER);
    var target = findPlayer(c, s.targetName);

    if (!owner || !target)
    {
        s.active = false;
        saveState(s);
        return;
    }

    var ownerDim = owner.getDimension();
    var targetDim = target.getDimension();

    if (ownerDim !== s.dimension && targetDim === s.dimension)
    {
        forceIntoDomain(c, owner, s, target);
    }
    else if (targetDim !== s.dimension && ownerDim === s.dimension)
    {
        forceIntoDomain(c, target, s, owner);
    }
    else if (ownerDim !== s.dimension && targetDim !== s.dimension)
    {
        s.dimension = ownerDim;
        forceIntoDomain(c, target, s, owner);
    }

    s.tick++;
    protectOwner(c, owner, s);
    saveState(s);

    keepInside(owner, s);
    keepTargetTrapped(c, target, s, owner);
    stopSpectator(target, s);

    var players = c.getServer().getAllPlayers();
    for (var i = 0; i < listSize(players); i++)
    {
        var p = listGet(players, i);
        if (!p || !p.isPlayer || !p.isPlayer()) continue;
        if (!p.getName) continue;

        var pname = p.getName();
        if (pname === OWNER || pname === s.targetName) continue;

        if (isAllyName(pname, s))
        {
            enforceAllyInDomain(c, p, s, owner, target);
            continue;
        }

        if (isEnemyName(pname, s))
        {
            enforceEnemyInDomain(c, p, s, owner, target);
            continue;
        }

        if (isSpectator(p)) continue;
        if (p.getDimension && p.getDimension() !== s.dimension) continue;

        var pos = p.getPosition();
        if (horizontalDistance(pos, s) <= s.radius + 0.4 && Math.abs(pos.y - s.centerY) <= 8.0)
        {
            pushOut(p, s);
        }
    }

    if (s.tick <= OPENING_TICKS)
    {
        drawOpening(c.getWorld(), s);
    }

    drawDomain(c.getWorld(), s);
    saveState(s);
    c.scheduleScript("domainLoop", LOOP_TICKS);
}

function main(c)
{
    if (handleProtectionEvent(c)) return;
    if (handleTargetRestrictionEvent(c)) return;

    var player = getPlayer(c);
    if (!player) return;

    var raw = readMessage(c);
    if (trim(raw).length === 0) return;

    var key = commandKey(raw);
    var action = commandWord(raw);
    var args = commandArgs(raw);

    if (isOwner(player))
    {
        if (action === "bag")
        {
            safeCancel(c);
            sendBondManipulation(c, player, args);
            return;
        }

        if (action === "ozelbag")
        {
            safeCancel(c);
            openCustomBondMenu(c, player);
            return;
        }

        if (key === "sorgula")
        {
            safeCancel(c);
            startDomain(c, player);
            return;
        }

        if (key === "cevap" || key === "soru")
        {
            safeCancel(c);
            openQuestionMenu(c, player);
            return;
        }

        if (key === "degisim" || key === "morph")
        {
            safeCancel(c);
            openMorphMenu(c, player);
            return;
        }

        if (key === "cagir")
        {
            safeCancel(c);
            openCallMenu(c, player);
            return;
        }

        if (key === "yok")
        {
            safeCancel(c);
            startOwnerVanish(c, player);
            return;
        }

        if (key === "morphizin" || key === "morphizni" || key === "izin")
        {
            safeCancel(c);
            openOwnerMorphPermit(c, player);
            return;
        }

        if (key === "kiril" || key === "kir" || key === "bitir")
        {
            safeCancel(c);
            stopDomain(c, player, "owner");
            return;
        }
    }

    acceptAnswer(c, player, raw);
}
