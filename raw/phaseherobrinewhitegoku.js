var MAX_DISTANCE = 24;
var STEP = 0.125;
var WALL_REACH = 1.75;
var ACTIVE_STATE = "eternal.phase.active";
var SESSION_PREFIX = "eternal.phase.session.";

var MORPH_SKIN = "https://r.resimlink.com/dA7t0C5EVL1c.png";
var EYE_TEXTURE = "https://r.resimlink.com/bJm1z6eXfMVW.png";

var PHASE_POSE =
    'CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{' +
    'right_arm:{P:[-6.0f,-2.0f,0.0f],C:-1593835521},' +
    'left_leg:{P:[2.0f,-12.0f,0.0f],C:-956301313},' +
    'right_armwear:{P:[0.0f,-4.0f,0.0f]},' +
    'outer:{P:[0.0f,4.0f,0.0f]},' +
    'left_legwear:{P:[0.0f,-6.0f,0.0f]},' +
    'body:{P:[0.0f,8.0f,0.0f],C:-1442840577},' +
    'bodywear:{P:[0.0f,-6.0f,0.0f]},' +
    'head:{P:[0.0f,8.0f,0.0f],C:-1778384897},' +
    'left_arm:{P:[6.0f,-2.0f,0.0f],C:-2097152001},' +
    'right_leg:{P:[-2.0f,-12.0f,0.0f],C:-1291845633},' +
    'right_legwear:{P:[0.0f,-6.0f,0.0f]},' +
    'anchor:{P:[0.0f,16.0f,0.0f],C:16777215},' +
    'left_armwear:{P:[0.0f,-4.0f,0.0f]}}},';

var PHASE_MORPH_NBT = '{Hitbox:{Eye:0.9f,Sneak:1.65f,Enabled:1b,Height:1.8f,Width:0.01f},' +
    buildPhaseMorph(true).substring(1);
var NORMAL_MORPH_NBT = buildPhaseMorph(false);

function eyePart(x) {
    return '{S:[0.16f,0.16f,-0.84f],T:[' + x + ',-0.21875f,-0.251f],' +
        'Limb:"head",Morph:{Lighting:0b,Shadow:0b,Texture:"' + EYE_TEXTURE +
        '",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b}}';
}

function buildPhaseMorph(active) {
    return '{Animation:{Animates:1b},Skin:"' + MORPH_SKIN + '",' +
        (active ? PHASE_POSE : '') +
        'BodyParts:[' + eyePart('0.125f') + ',' + eyePart('-0.125f') + '],' +
        'Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,' +
        'Abilities:["fire_proof","fly","hungerless","night_vision"],' +
        'Updates:1b,HP:10000,Attack:"null",Hostile:1b},' +
        'Name:"blockbuster.fred",ForcedSettings:1b}';
}

function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var states = player.getStates();
    if (states.has(ACTIVE_STATE) && !mappet.get(sessionKey(player))) {
        deactivate(player);
    }

    var active = states.has(ACTIVE_STATE);
    var accent = active ? 0xff56e6b7 : 0xffb69aff;
    var ui = mappet.createUI(c, "onPhaseMenu").background();
    var panel = ui.graphics();

    panel.rxy(0.5, 0.5).wh(220, 108).anchor(0.5);
    panel.rect(0, 0, 220, 108, 0xff191724 | 0);
    panel.rect(0, 0, 220, 2, accent | 0);
    panel.text("Phase Mod", 14, 15, 0xfffaf7ff | 0);
    panel.text(active ? "AKTİF" : "DEAKTİF", 149, 15, accent | 0);
    panel.text("Duvara bak ve Shift'e bas.", 14, 37, 0xffd3cbe0 | 0);

    var toggle = ui.button(active ? "Deaktif Et" : "Aktif Et");
    toggle.background(0xff392d54 | 0);
    toggle.id("phase_toggle").rx(0.5).ry(0.5, 5).wh(192, 22).anchor(0.5, 0);

    var close = ui.button("Kapat");
    close.background(0xff252032 | 0);
    close.id("phase_close").rx(0.5).ry(0.5, 30).wh(192, 18).anchor(0.5, 0);
    player.openUI(ui);
}

function sessionKey(player) {
    return SESSION_PREFIX + player.getUniqueId();
}

function onPhaseMenu(c) {
    var player = c.getPlayer();
    if (!player) return;

    var ui = player.getUIContext();
    if (!ui || ui.isClosed()) return;

    var action = String(ui.getLast());
    if (action === "phase_close") {
        player.closeUI();
    } else if (action === "phase_toggle") {
        if (player.getStates().has(ACTIVE_STATE)) {
            deactivate(player);
        } else {
            activate(c, player);
        }
        main(c);
    }
}

function activate(c, player) {
    if (Number(player.getGameMode()) !== 0) {
        player.send("§cPhase Mod sadece Survival'da açılabilir.");
        return;
    }

    var morph = mappet.createMorph(PHASE_MORPH_NBT);
    if (!morph || !player.setMorph(morph)) {
        player.send("§cPhase morphu uygulanamadı.");
        return;
    }

    var token = String(Java.type("java.util.UUID").randomUUID());
    var uuid = String(player.getUniqueId());

    player.getStates().setNumber(ACTIVE_STATE, 1);
    mappet.set(sessionKey(player), token);

    c.setValue("eternalPhaseToken", token);
    c.setValue("eternalPhasePlayer", String(player.getName()));
    c.setValue("eternalPhaseUUID", uuid);
    c.setValue("eternalPhaseSneaking", player.isSneaking());
    c.scheduleScript("phaseTick", 1);
}

function deactivate(player) {
    var states = player.getStates();
    if (!states.has(ACTIVE_STATE)) return;

    var morph = mappet.createMorph(NORMAL_MORPH_NBT);
    if (!morph || !player.setMorph(morph)) {
        player.send("§cNormal morph uygulanamadı.");
        return;
    }

    mappet.set(sessionKey(player), "");
    states.reset(ACTIVE_STATE);
}

function phaseReset(c) {
    var player = c.getPlayer();
    if (player) deactivate(player);
}

function phaseTick(c) {
    var uuid = String(c.getValue("eternalPhaseUUID"));
    var token = String(c.getValue("eternalPhaseToken"));
    var key = SESSION_PREFIX + uuid;
    if (String(mappet.get(key)) !== token) return;

    var player = c.getServer().getPlayer(String(c.getValue("eternalPhasePlayer")));
    if (!player || String(player.getUniqueId()) !== uuid) {
        mappet.set(key, "");
        return;
    }

    if (Number(player.getGameMode()) !== 0 || player.getHp() <= 0) {
        deactivate(player);
        return;
    }

    var sneaking = player.isSneaking();
    var pressed = sneaking && String(c.getValue("eternalPhaseSneaking")) !== "true";
    c.setValue("eternalPhaseSneaking", sneaking);

    if (pressed && !player.getUIContext() && !player.getMount()) {
        try {
            passThroughWall(player);
        } catch (error) {
            player.send("§cPhase geçişi durdu. " + error);
        }
    }

    c.scheduleScript("phaseTick", 1);
}

function passThroughWall(player) {
    var entity = player.getMinecraftPlayer();
    var world = player.getWorld().getMinecraftWorld();
    var pos = player.getPosition();
    var yaw = Number(player.getYaw()) * Math.PI / 180;
    var dx = -Math.sin(yaw);
    var dz = Math.cos(yaw);

    var origin = entity.func_180425_c();
    var bounds = player.getBoundingBox();
    var gx = Math.max(0, (0.6 - (bounds.maxX - bounds.minX)) / 2);
    var gy = Math.max(0, (1.8 - (bounds.maxY - bounds.minY)) / 2);
    var gz = Math.max(0, (0.6 - (bounds.maxZ - bounds.minZ)) / 2);
    var box = entity.func_174813_aQ().func_72314_b(gx, gy, gz)
        .func_72317_d(0, gy, 0);
    var border = world.func_175723_af();
    var baseX = Math.floor(pos.x);
    var baseZ = Math.floor(pos.z);
    var wall = -1;

    function clearance(x, y, z) {
        var min = origin.func_177982_a(
            Math.floor(bounds.minX - gx + x + 0.0001) - baseX, 0,
            Math.floor(bounds.minZ - gz + z + 0.0001) - baseZ
        );
        var max = origin.func_177982_a(
            Math.floor(bounds.maxX + gx + x - 0.0001) - baseX, 0,
            Math.floor(bounds.maxZ + gz + z - 0.0001) - baseZ
        );

        if (bounds.minY + y < 0 || bounds.maxY + gy * 2 + y > 256 ||
            !world.func_175706_a(min, max, true) ||
            !border.func_177746_a(min) || !border.func_177746_a(max)) {
            return -1;
        }

        var next = box.func_72317_d(x, y, z);
        return world.func_184144_a(entity, next).isEmpty() ? 1 : 0;
    }

    function teleport(x, y, z) {
        player.setPosition(pos.x + x, pos.y + y, pos.z + z);
        player.setFallDistance(0);
    }

    var end = MAX_DISTANCE;

    for (var distance = STEP; distance <= MAX_DISTANCE; distance += STEP) {
        var x = dx * distance;
        var z = dz * distance;
        var result = clearance(x, 0, z);

        if (result < 0) {
            end = distance - STEP;
            break;
        }

        if (result === 0) {
            if (wall < 0) wall = distance;
        } else if (wall >= 0) {
            teleport(x, 0, z);
            return;
        } else if (distance >= WALL_REACH) {
            return;
        }
    }

    if (wall < 0) return;

    var alternatives = [
        [0.5, 0], [-0.5, 0],
        [0, 1], [0, -1],
        [0.5, 1], [-0.5, 1],
        [0.5, -1], [-0.5, -1]
    ];

    for (var d = wall + 0.75; d <= end; d += STEP) {
        for (var i = 0; i < alternatives.length; i++) {
            var side = alternatives[i][0];
            var y = alternatives[i][1];
            var offX = dx * d - dz * side;
            var offZ = dz * d + dx * side;

            if (clearance(offX, y, offZ) === 1) {
                teleport(offX, y, offZ);
                return;
            }
        }
    }

    player.sendActionBar("§cPhase menzilinde yeterli boşluk yok.");
}