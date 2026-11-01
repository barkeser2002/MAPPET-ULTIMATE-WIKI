// Klonlanma - Mappet 1.12.2 / Nashorn
// Chat trigger: Player Chat -> this script -> main
//
// Komutlar:
//   !klon             varsayilan sayida klon cikarir
//   !klon 6           6 klon cikarir
//   !klon temiz       klonlari siler
//   !klon yenile 4    temizleyip tekrar cikarir
//
// Direct trigger:
//   main, start, temizle, klonLoop

var OWNER = "Si0n";
var OWNER_ALIASES = ["Si0n"];

var DEFAULT_COUNT = 4;
var MAX_COUNT = 16;
var LOOP_INTERVAL = 1;
var MORPH_SYNC_INTERVAL = 5;
var ITEM_SYNC_INTERVAL = 10;
var EFFECT_SYNC_INTERVAL = 20;
var CLONE_RADIUS = 1.45;
var FOLLOW_SMOOTH = 0.42;
var IDLE_SMOOTH = 0.28;

var STATE_KEY = "klonlanma_state_v1";
var RUN_KEY = "klonlanma_run_v1";
var NPC_ID = "mappet_clone_runtime";
var CLONE_MARK = "mappet_runtime_clone";

var EntityNpc = Java.type("mchorse.mappet.entities.EntityNpc");
var Npc = Java.type("mchorse.mappet.api.npcs.Npc");
var NpcState = Java.type("mchorse.mappet.api.npcs.NpcState");
var ScriptNpc = Java.type("mchorse.mappet.api.scripts.code.entities.ScriptNpc");
var MorphUtils = Java.type("mchorse.metamorph.api.MorphUtils");
var PotionEffect = Java.type("net.minecraft.potion.PotionEffect");
var JFloat = Java.type("java.lang.Float");

function defaultState() {
    return {
        active: false,
        owner: OWNER,
        runId: 0,
        tick: 0,
        count: DEFAULT_COUNT,
        cloneIds: []
    };
}

function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    try {
        var s = JSON.parse(String(raw));
        if (!s.cloneIds) s.cloneIds = [];
        if (!s.owner) s.owner = OWNER;
        if (!s.count) s.count = DEFAULT_COUNT;
        if (!s.tick) s.tick = 0;
        if (!s.runId) s.runId = 0;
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
    if (raw.length > 0) {
        var parsed = parseCommand(raw);
        if (!parsed) return;

        try {
            handleCommand(c, p, parsed.args);
        } catch (err) {
            p.send("\u00a7c[Klon] Komut hatasi: " + err);
        }
        return;
    }

    try {
        spawnClones(c, p, DEFAULT_COUNT, true);
    } catch (err2) {
        p.send("\u00a7c[Klon] Baslatma hatasi: " + err2);
    }
}

function start(c) {
    var p = getPlayer(c);
    if (!p) return;

    spawnClones(c, p, DEFAULT_COUNT, true);
}

function temizle(c) {
    var p = getPlayer(c);

    clearClones(c, true);
    if (p) p.send("\u00a7a[Klon] Klonlar temizlendi.");
}

function handleCommand(c, p, args) {
    var text = trim(args);
    var parts = text.length === 0 ? [] : text.split(/\s+/);
    var first = parts.length > 0 ? lower(parts[0]) : "";

    if (first === "temiz" || first === "sil" || first === "reset" || first === "stop") {
        clearClones(c, true);
        p.send("\u00a7a[Klon] Klonlar silindi.");
        return;
    }

    if (first === "durum") {
        var s = loadState();
        p.send("\u00a77[Klon] aktif=" + s.active + " sayi=" + s.cloneIds.length + " run=" + s.runId);
        return;
    }

    var refresh = first === "yenile" || first === "refresh";
    var countText = refresh ? (parts[1] || "") : (parts[0] || "");
    var count = parseInt(countText, 10);

    if (!isFinite(count) || count <= 0) count = DEFAULT_COUNT;
    count = Math.max(1, Math.min(MAX_COUNT, count));

    spawnClones(c, p, count, true);
}

function spawnClones(c, owner, count, announce) {
    clearClones(c, false);

    var state = defaultState();
    state.active = true;
    state.owner = owner.getName();
    state.count = count;
    state.runId = nowMs();
    state.tick = 0;
    state.cloneIds = [];
    var pos = owner.getPosition();
    var world = c.getWorld();

    for (var i = 0; i < count; i++) {
        var spawn = offsetFor(owner, i, count, 1.2, 0);
        var clone = createCloneEntity(c, owner, pos.x + spawn.x, pos.y, pos.z + spawn.z, i);

        if (clone) {
            state.cloneIds.push(clone.getUniqueId());
            polishClone(clone, owner, i);
            burst(world, pos.x + spawn.x, pos.y + 1, pos.z + spawn.z, i);
        }
    }

    world.playSound("minecraft:entity.endermen.teleport", pos.x, pos.y + 1, pos.z, 1.8, 0.72);
    world.playSound("minecraft:block.enchantment_table.use", pos.x, pos.y + 1, pos.z, 1.3, 1.55);

    if (state.cloneIds.length === 0) {
        state.active = false;
        saveState(state);
        mappet.set(RUN_KEY, String(state.runId));
        owner.send("\u00a7c[Klon] Klon olusmadi. Ustteki spawn hatasini bana atarsan direkt nokta atisi duzeltirim.");
        return;
    }

    saveState(state);
    mappet.set(RUN_KEY, String(state.runId));

    c.setValue("klon_run_id", state.runId);
    c.scheduleScript("klonLoop", LOOP_INTERVAL);

    if (announce) {
        owner.send("\u00a7d[Klon] \u00a7f" + state.cloneIds.length + "\u00a77 klon aktif. \u00a78(!klon temiz)");
    }
}

function createCloneEntity(c, owner, x, y, z, index) {
    var actorResult = createActorClone(c, owner, x, y, z, index);
    if (actorResult.entity) return actorResult.entity;

    var npcResult = createNpcClone(c, owner, x, y, z, index);
    if (npcResult.entity) return npcResult.entity;

    sendSpawnErrorOnce(owner, "Actor: " + actorResult.error + " | NPC: " + npcResult.error);
    return null;
}

function createActorClone(c, owner, x, y, z, index) {
    try {
        var tag = mappet.createCompound("{NoAI:1b,Silent:1b,Invulnerable:1b,PersistenceRequired:1b}");
        var clone = c.getWorld().spawnEntity("blockbuster:actor", x, y, z, tag);

        if (!clone) {
            return { entity: null, error: "blockbuster:actor spawnEntity null" };
        }

        setupCommonClone(clone, owner, index);
        syncMorph(owner, clone);

        return { entity: clone, error: "" };
    } catch (e) {
        return { entity: null, error: String(e) };
    }
}

function createNpcClone(c, owner, x, y, z, index) {
    try {
        var mcWorld = c.getWorld().getMinecraftWorld();
        var npcData = new Npc();
        npcData.setId(NPC_ID);

        var st = new NpcState();
        st.stateName.set("default");
        st.id.set(NPC_ID);
        st.invincible.set(true);
        st.killable.set(false);
        st.canFallDamage.set(false);
        st.canGetBurned.set(false);
        st.speed.set(jfloat(4.5));
        st.pathDistance.set(jfloat(0.0));
        st.lookAtPlayer.set(false);
        st.lookAround.set(false);
        st.wander.set(false);
        st.alwaysWander.set(false);
        st.canSwim.set(true);
        st.shadowSize.set(jfloat(0.6));
        st.morph = playerVisualMorph(owner);

        npcData.states.put("default", st);

        var entity = new EntityNpc(mcWorld);
        entity.setPosition(x, y, z);
        entity.setNpc(npcData, st);
        entity.world.spawnEntity(entity);
        entity.initialize();

        var clone = new ScriptNpc(entity);
        setupCommonClone(clone, owner, index);

        try { entity.setSilent(true); } catch (e1) {}

        return { entity: clone, error: "" };
    } catch (e) {
        return { entity: null, error: String(e) };
    }
}

function setupCommonClone(clone, owner, index) {
    applyHiddenName(clone, owner.getName());
    try { clone.setAIEnabled(false); } catch (e1) {}
    try { clone.setSpeed(jfloat(0.0)); } catch (e2) {}
    try { clone.setMaxHp(jfloat(2048.0)); } catch (e3) {}
    try { clone.setHp(jfloat(2048.0)); } catch (e4) {}

    var data = clone.getEntityData();
    data.setBoolean(CLONE_MARK, true);
    data.setString("clone_owner", owner.getName());
    data.setInt("clone_index", index);
}

function clearClones(c, deactivate) {
    var s = loadState();
    var world = c.getWorld();

    for (var i = 0; i < s.cloneIds.length; i++) {
        var e = getEntity(c, s.cloneIds[i]);
        if (e) {
            try {
                var p = e.getPosition();
                vanishBurst(world, p.x, p.y + 1.0, p.z, i);
                e.remove();
            } catch (err) {}
        }
    }

    if (deactivate) {
        s.active = false;
        s.cloneIds = [];
        s.runId = nowMs();
        saveState(s);
        mappet.set(RUN_KEY, String(s.runId));
    }
}

function klonLoop(c) {
    var s = loadState();
    if (!s.active) return;

    var run = Number(c.getValue("klon_run_id"));
    if (run && Number(s.runId) !== run) return;

    var owner = findOwner(c, s.owner);
    if (!owner) {
        c.setValue("klon_run_id", s.runId);
        c.scheduleScript("klonLoop", 20);
        return;
    }

    s.tick = Number(s.tick || 0) + 1;
    var ownerMoving = isOwnerMoving(owner);

    var alive = [];
    for (var i = 0; i < s.cloneIds.length; i++) {
        var clone = getEntity(c, s.cloneIds[i]);

        if (!clone) {
            var pos = owner.getPosition();
            var off = offsetFor(owner, i, Math.max(1, s.count), 1.2, s.tick);
            clone = createCloneEntity(c, owner, pos.x + off.x, pos.y, pos.z + off.z, i);
        }

        if (clone) {
            updateClone(c, owner, clone, i, Math.max(1, s.count), s.tick, ownerMoving);
            alive.push(clone.getUniqueId());
        }
    }

    while (alive.length < s.count) {
        var idx = alive.length;
        var p = owner.getPosition();
        var extra = offsetFor(owner, idx, s.count, 1.2, s.tick);
        var created = createCloneEntity(c, owner, p.x + extra.x, p.y, p.z + extra.z, idx);
        if (!created) break;
        updateClone(c, owner, created, idx, s.count, s.tick, ownerMoving);
        alive.push(created.getUniqueId());
    }

    s.cloneIds = alive;
    saveState(s);

    c.setValue("klon_run_id", s.runId);
    c.scheduleScript("klonLoop", LOOP_INTERVAL);
}

function updateClone(c, owner, clone, index, count, tick, ownerMoving) {
    var world = c.getWorld();
    var op = owner.getPosition();
    var cp = clone.getPosition();
    var sprintBoost = owner.isSprinting() ? 0.55 : 0.0;
    var radius = CLONE_RADIUS + sprintBoost;
    var off = offsetFor(owner, index, count, radius, tick, ownerMoving);
    var wave = ownerMoving ? Math.sin((tick + index * 13) * 0.18) * 0.05 : 0;

    var tx = op.x + off.x;
    var tz = op.z + off.z;
    var ty = groundY(world, tx, op.y, tz);

    if (owner.isSneaking()) {
        tx *= 0.985;
        tx += op.x * 0.015;
        tz *= 0.985;
        tz += op.z * 0.015;
    }

    ty = groundY(world, tx, op.y, tz);

    var dx = tx - cp.x;
    var dy = clamp(ty - cp.y, -0.75, 0.75);
    var dz = tz - cp.z;

    var far = (dx * dx + (ty - cp.y) * (ty - cp.y) + dz * dz) > 36;
    var flatClose = (dx * dx + dz * dz) < 0.035 && Math.abs(ty - cp.y) < 0.12;
    if (!ownerMoving && flatClose) {
        clone.setMotion(0, 0, 0);
        clone.setPosition(cp.x, ty, cp.z);
    } else if (far) {
        clone.setPosition(tx, ty, tz);
        clone.setMotion(0, 0, 0);
    } else {
        var smooth = ownerMoving ? FOLLOW_SMOOTH : IDLE_SMOOTH;
        clone.setMotion(dx * 0.55, 0, dz * 0.55);
        clone.setPosition(cp.x + dx * smooth, cp.y + dy * 0.55, cp.z + dz * smooth);
    }

    var yaw = owner.getYaw() + (ownerMoving ? Math.sin((tick + index * 9) * 0.12) * 2.0 : idleYawOffset(index));
    var pitch = owner.getPitch() + wave * 8.0;
    clone.setRotations(jfloat(pitch), jfloat(yaw), jfloat(yaw));
    applyHiddenName(clone, owner.getName());

    copyFlags(owner, clone);

    if (tick % MORPH_SYNC_INTERVAL === 0) syncMorph(owner, clone);
    if (tick % ITEM_SYNC_INTERVAL === 0) syncItems(owner, clone);
    if (tick % EFFECT_SYNC_INTERVAL === 0) syncEffects(owner, clone);

    if (ownerMoving && tick % 20 === index % 20) {
        var p = clone.getPosition();
        fx(world, "witchMagic", p.x, p.y + 1.0, p.z, 2, 0.12, 0.22, 0.12, 0.01);
    }
}

function polishClone(clone, owner, index) {
    syncMorph(owner, clone);
    syncItems(owner, clone);
    syncEffects(owner, clone);
    copyFlags(owner, clone);
}

function syncMorph(owner, clone) {
    try {
        var morph = playerVisualMorph(owner);
        if (morph) clone.setMorph(copyMorph(morph));
    } catch (e) {}
}

function syncItems(owner, clone) {
    try { clone.setMainItem(owner.getMainItem()); } catch (e1) {}
    try { clone.setOffItem(owner.getOffItem()); } catch (e2) {}
    try { clone.setHelmet(owner.getHelmet()); } catch (e3) {}
    try { clone.setChestplate(owner.getChestplate()); } catch (e4) {}
    try { clone.setLeggings(owner.getLeggings()); } catch (e5) {}
    try { clone.setBoots(owner.getBoots()); } catch (e6) {}
}

function syncEffects(owner, clone) {
    try {
        var src = getMcEntity(owner);
        var dst = getMcEntity(clone);
        if (!src || !dst || !src.getActivePotionEffects || !dst.addPotionEffect) return;

        try { dst.clearActivePotions(); } catch (e1) {}

        var it = src.getActivePotionEffects().iterator();
        while (it.hasNext()) {
            var eff = it.next();
            var potion = eff.getPotion();
            var duration = eff.getDuration();
            var amp = eff.getAmplifier();
            var ambient = false;
            var particles = true;

            try { ambient = eff.getIsAmbient(); } catch (e2) {}
            try { particles = eff.doesShowParticles(); } catch (e3) {}

            dst.addPotionEffect(new PotionEffect(potion, duration, amp, ambient, particles));
        }
    } catch (e) {}
}

function copyFlags(owner, clone) {
    try {
        var om = getMcEntity(owner);
        var cm = getMcEntity(clone);
        cm.setSneaking(om.isSneaking());
        cm.setSprinting(om.isSprinting());
        cm.onGround = true;
        cm.fallDistance = 0;
        cm.hurtResistantTime = 20;
    } catch (e) {}
}

function offsetFor(owner, index, count, radius, tick, ownerMoving) {
    var slot = ownerMoving ? followSlot(index) : formationSlot(index, count);
    var jitter = ownerMoving ? Math.sin((tick + index * 23) * 0.07) * 0.12 : 0;
    var yawRad = owner.getYaw() * Math.PI / 180;
    var localX = (slot.x + jitter) * radius;
    var localZ = slot.z * radius;
    var rightX = Math.cos(yawRad);
    var rightZ = Math.sin(yawRad);
    var backX = Math.sin(yawRad);
    var backZ = -Math.cos(yawRad);

    return {
        x: localX * rightX + localZ * backX,
        z: localX * rightZ + localZ * backZ
    };
}

function followSlot(index) {
    var slots = [
        { x: -0.85, z: 1.05 },
        { x: 0.90, z: 1.20 },
        { x: -1.60, z: 1.70 },
        { x: 1.70, z: 1.85 },
        { x: -0.20, z: 2.35 },
        { x: 0.35, z: 2.65 },
        { x: -2.45, z: 2.15 },
        { x: 2.50, z: 2.25 },
        { x: -1.20, z: 3.05 },
        { x: 1.35, z: 3.20 },
        { x: -3.05, z: 2.90 },
        { x: 3.10, z: 3.00 },
        { x: -0.45, z: 3.85 },
        { x: 0.60, z: 4.05 },
        { x: -2.05, z: 4.00 },
        { x: 2.15, z: 4.15 }
    ];
    return slots[index % slots.length];
}

function formationSlot(index, count) {
    if (count === 1) return { x: 0, z: 1.45 };

    var slots = [
        { x: -0.95, z: 0.75 },
        { x: 0.95, z: 0.75 },
        { x: -1.85, z: 1.05 },
        { x: 1.85, z: 1.05 },
        { x: -0.35, z: 1.65 },
        { x: 0.35, z: 1.65 },
        { x: -2.75, z: 1.55 },
        { x: 2.75, z: 1.55 },
        { x: -1.30, z: 2.25 },
        { x: 1.30, z: 2.25 },
        { x: -3.35, z: 2.30 },
        { x: 3.35, z: 2.30 },
        { x: -0.55, z: 3.00 },
        { x: 0.55, z: 3.00 },
        { x: -2.25, z: 3.15 },
        { x: 2.25, z: 3.15 }
    ];

    return slots[index % slots.length];
}

function isOwnerMoving(owner) {
    try {
        var m = owner.getMotion();
        var dx = Number(m.x);
        var dy = Number(m.y);
        var dz = Number(m.z);

        return (dx * dx + dy * dy + dz * dz) > 0.0009 || owner.isSprinting();
    } catch (e) {
        return true;
    }
}

function idleYawOffset(index) {
    var offsets = [-3, 3, -6, 6, -1, 1, -9, 9, -4, 4, -12, 12, -2, 2, -7, 7];
    return offsets[index % offsets.length];
}

function copyMorph(morph) {
    if (!morph) return null;
    try { return MorphUtils.copy(morph); } catch (e) {}

    try {
        return mappet.createMorph(morph.toNBT());
    } catch (e1) {}

    return morph;
}

function playerVisualMorph(player) {
    try {
        var morph = player.getMorph();
        if (morph) return copyMorph(morph);
    } catch (e1) {}

    try {
        return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + player.getSkin() + '",Settings:{Hands:1b}}');
    } catch (e2) {}

    try {
        return mappet.createMorph('{Name:"blockbuster.fred",Settings:{Hands:1b}}');
    } catch (e3) {}

    return null;
}

function burst(world, x, y, z, index) {
    fx(world, "portal", x, y, z, 28, 0.28, 0.48, 0.28, 0.09);
    fx(world, "spellWitch", x, y, z, 18, 0.22, 0.36, 0.22, 0.025);
    fx(world, "smokeLarge", x, y - 0.15, z, 10, 0.18, 0.12, 0.18, 0.02);
    fx(world, "critMagic", x, y + 0.25, z, 8, 0.16, 0.18, 0.16, 0.025);
    world.playSound("minecraft:entity.endermen.teleport", x, y, z, 0.9, 0.82 + index * 0.06);
    world.playSound("minecraft:entity.evocation_illager.cast_spell", x, y, z, 0.75, 1.35 + index * 0.04);
}

function vanishBurst(world, x, y, z, index) {
    fx(world, "smokeLarge", x, y, z, 24, 0.28, 0.34, 0.28, 0.035);
    fx(world, "spellWitch", x, y, z, 12, 0.20, 0.25, 0.20, 0.02);
    fx(world, "portal", x, y, z, 12, 0.18, 0.28, 0.18, 0.06);
    world.playSound("minecraft:entity.endermen.teleport", x, y, z, 0.65, 0.55 + index * 0.04);
    world.playSound("minecraft:block.fire.extinguish", x, y, z, 0.45, 0.9);
}

function applyHiddenName(entity, name) {
    try {
        var mc = getMcEntity(entity);
        if (!mc) return;

        mc.setCustomNameTag(String(name));
        mc.setAlwaysRenderNameTag(false);
    } catch (e) {}
}

function groundY(world, x, nearY, z) {
    var bx = Math.floor(x);
    var bz = Math.floor(z);
    var base = Math.floor(nearY);

    for (var y = base + 2; y >= base - 10; y--) {
        if (!isAirAt(world, bx, y, bz) && isAirAt(world, bx, y + 1, bz)) {
            return y + 1.0;
        }
    }

    for (var up = base + 3; up <= base + 5; up++) {
        if (!isAirAt(world, bx, up - 1, bz) && isAirAt(world, bx, up, bz)) {
            return up;
        }
    }

    return nearY;
}

function isAirAt(world, x, y, z) {
    try {
        return world.getBlock(x, y, z).isAir();
    } catch (e) {
        return true;
    }
}

function fx(world, name, x, y, z, count, dx, dy, dz, speed) {
    try {
        var type = mappet.getParticleType(name);
        if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    } catch (e) {}
}

function findOwner(c, name) {
    try {
        var p = c.getServer().getPlayer(name);
        if (p) return p;
    } catch (e1) {}

    for (var i = 0; i < OWNER_ALIASES.length; i++) {
        try {
            var a = c.getServer().getPlayer(OWNER_ALIASES[i]);
            if (a) return a;
        } catch (e2) {}
    }

    return null;
}

function getEntity(c, uuid) {
    try {
        if (!uuid) return null;
        var e = c.getServer().getEntity(String(uuid));
        if (!e) return null;

        var data = e.getEntityData();
        if (data && data.getBoolean(CLONE_MARK)) return e;
    } catch (err) {}

    return null;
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

function getMcEntity(entity) {
    try { return entity.getMinecraftEntity(); } catch (e) {}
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

    var klonAt = lower(s).indexOf("!klon");
    if (klonAt > 0) {
        s = trim(s.substring(klonAt));
    }

    if (s.charAt(0) === "/" || s.charAt(0) === "!") {
        s = trim(s.substring(1));
    }

    var space = s.indexOf(" ");
    var token = space < 0 ? s : s.substring(0, space);
    var args = space < 0 ? "" : trim(s.substring(space + 1));
    var cmd = lower(token).replace(/\u0131/g, "i");

    var compact = cmd.match(/^klon(\d+)$/);
    if (compact) {
        return { cmd: "klon", args: compact[1] };
    }

    if (cmd === "klon" || cmd === "clone" || cmd === "klonlanma") {
        return { cmd: cmd, args: args };
    }

    return null;
}

function trim(s) {
    return String(s || "").replace(/^\s+|\s+$/g, "");
}

function lower(s) {
    return String(s || "").toLowerCase();
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function nowMs() {
    return Date.now();
}

function jfloat(value) {
    return JFloat.valueOf(Number(value));
}

function sendSpawnErrorOnce(player, error) {
    var key = "klon_spawn_error_once";
    try {
        var states = player.getStates();
        if (states.getString(key) === String(error)) return;
        states.setString(key, String(error));
    } catch (e) {}

    try { player.send("\u00a7c[Klon] Spawn hatasi: " + error); } catch (e1) {}
}
