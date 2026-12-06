var CFG = {
    sablon: "herobrine_muhafiz",
    efsaneler: [],
    can: 32,
    hasar: 4,
    oyuncuVurusMesafesi: 2.8,
    tarama: 12,
    hedefMesafesi: 48,
    takipMesafesi: 48,
    tik: 5,
    hizlar: [1.20, 1.65, 2.15],
    modDusmanlari: [],
    saldiriAraligi: 20,
    hedefVurusAraligi: 12
};

var QUICK = ["follow", "rally", "hold", "guard", "retreat", "move", "patrol", "attack"];
var QUICK_NAMES = {
    follow: "Takip", rally: "Yanımda Toplan", hold: "Dur", guard: "Koru",
    retreat: "Geri Çekil", move: "Oraya Git", patrol: "Devriye", attack: "Hedefe Saldır"
};

var KEY = "codeman.npc_birligi";
var VANILLA_HOSTILES = ("zombie husk zombie_villager skeleton stray wither_skeleton spider cave_spider " +
    "creeper enderman endermite silverfish witch slime magma_cube ghast blaze guardian elder_guardian " +
    "shulker vex vindication_illager evocation_illager wither ender_dragon zombie_pigman").split(" ");
var SPEED_NAMES = ["Yürüyüş", "Hızlı", "Depar"];
var NAMES = ["Öncü I", "Öncü II", "Muhafız I", "Muhafız II"];
var MODES = {
    follow: "Takip",
    move: "Konuma ilerliyor",
    guard: "Mevziyi koruyor",
    attack: "Hedefe saldırıyor",
    retreat: "Geri çekiliyor",
    hold: "Konumu tutuyor",
    patrol: "Devriye geziyor",
    rally: "Toplanıyor",
    recall: "Geri çağrılıyor"
};

function main(c) {
    var player = c.getPlayer();
    if (!player || player.getHp() <= 0) return;

    var data = readSquad(player);
    var now = player.getDimension() + ":" + player.getWorld().getTotalTime();
    var clickKey = sessionKey(player) + ".click";
    if (String(mappet.get(clickKey)) === now) return;
    mappet.set(clickKey, now);

    if (player.isSneaking() && data.pick) {
        data.pick = "";
        saveSquad(player, data);
        openSquad(c, player, data);
    } else if (data.pick || player.isSneaking()) {
        aimOrder(c, player, data, data.pick || "quick");
    } else {
        startSquad(c, player, data);
        openSquad(c, player, data);
    }
}

function sessionKey(player) {
    return KEY + ".run." + player.getUniqueId();
}

function readSquad(player) {
    var raw = String(player.getStates().getString(KEY));
    if (raw) {
        var saved = JSON.parse(raw);
        if (saved.speed !== 0 && saved.speed !== 1 && saved.speed !== 2) saved.speed = 1;
        return saved;
    }
    return {units: [], mode: "follow", pick: "", dim: 0, anchor: null, target: "", speed: 1};
}

function saveSquad(player, data) {
    player.getStates().setString(KEY, JSON.stringify(data));
}

function textButton(ui, id, label, x, y, width, color) {
    var button = ui.button(label);
    button.background(color | 0);
    button.id(id).rx(0.5, x - 196).ry(0.5, y - 132).wh(width, 20);
}

function statusLabel(ui, id, x, y, width) {
    var label = ui.label("");
    label.labelAnchor(0, 0.5);
    label.id(id).rx(0.5, x - 196).ry(0.5, y - 132).wh(width, 12);
}

function openSquad(c, player, data) {
    var ui = mappet.createUI(c, "squadMenu").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff18385d | 0, 0xff0a1323 | 0);
    g.rect(0, 0, 392, 2, 0xff64caff | 0);
    g.rect(12, 70, 146, 151, 0xff111f34 | 0);
    g.rect(166, 70, 214, 151, 0xff142944 | 0);
    g.text("Herobrine Bot menüsü", 14, 11, 0xffeaf6ff | 0);
    g.text("MUHAFIZLAR", 20, 75, 0xff9cdaff | 0);
    g.text("TAKTİK EMİRLER", 174, 75, 0xff9cdaff | 0);
    statusLabel(ui, "squad_order", 14, 27, 364);
    statusLabel(ui, "squad_speed", 20, 198, 130);

    g.rect(12, 41, 368, 25, 0xff10243a | 0);
    var quick = quickSlots(data);
    for (var q = 0; q < quick.length; q++) {
        textButton(ui, "quick_" + q, QUICK_NAMES[quick[q]],
            14 + q * 87, 43, 82, 0xff203a62);
    }
    textButton(ui, "quick_settings", "Yuvaları Düzenle", 276, 43, 102, 0xff263553);

    for (var i = 0; i < 4; i++) {
        var y = 90 + i * 26;
        g.rect(18, y, 134, 24, (i % 2 === 0 ? 0xff1b3454 : 0xff172c49) | 0);
        g.rect(18, y, 2, 24, 0xff4c9ae4 | 0);
        g.text(NAMES[i], 25, y + 3, 0xffe0efff | 0);
        statusLabel(ui, "squad_hp_" + i, 25, y + 13, 120);
    }

    var buttons = [
        ["call", "Birliği Çağır"], ["recall", "Birliği Geri Çağır"],
        ["follow", "Beni Takip Et"], ["move", "Oraya Git"],
        ["guard", "Burayı Koru"], ["attack", "Hedefe Saldır"],
        ["retreat", "Geri Çekil"], ["hold", "Olduğun Yerde Kal"],
        ["patrol", "Devriye Kur"], ["rally", "Yanımda Toplan"],
        ["speed", "Hız Modunu Değiştir"], ["close", "Kapat"]
    ];

    for (var j = 0; j < buttons.length; j++) {
        textButton(ui, buttons[j][0], buttons[j][1],
            174 + j % 2 * 102, 88 + Math.floor(j / 2) * 22, 95,
            j < 2 || j === 5 ? 0xff285582 : 0xff213b60);
    }

    textButton(ui, "targets", "Oyuncular / Hedef Seç", 12, 230, 146, 0xff2c6399);
    textButton(ui, "stats", "Can ve Hasar Ayarları", 166, 230, 214, 0xff285582);

    player.openUI(ui);
    updateSquadUI(c.getServer(), player, data);
}

function updateSquadUI(server, player, data) {
    var ui = player.getUIContext();
    if (!ui || ui.isClosed() || !ui.get("squad_order")) return;

    var status = data.units.length ? MODES[data.mode] : "Birlik hazır. Çağırmak için düğmeye bas.";
    if (data.units.length && Number(player.getDimension()) !== data.dim) {
        status = "Birlik başka boyutta. Kurulduğu boyuta dön.";
    }

    if (data.mode === "attack" && data.target) {
        var target = server.getEntity(data.target);
        if (target) status += "  ›  " + String(target.getName()).substring(0, 26);
    }

    ui.get("squad_order").label(status);
    ui.get("squad_speed").label("§dHız §f" + SPEED_NAMES[data.speed]);

    for (var i = 0; i < 4; i++) {
        var unit = data.units[i];
        var npc = unit ? server.getEntity(unit.id) : null;
        var line = unit ? "§7Bölge yüklü değil" : "§7—";

        if (npc) {
            var hp = Math.max(0, Number(npc.getHp()));
            var max = Math.max(1, Number(npc.getMaxHp()));
            var bars = Math.min(8, Math.ceil(hp / max * 8));
            line = (hp / max < 0.35 ? "§c" : "§a") +
                new Array(bars + 1).join("|") + "§8" +
                new Array(9 - bars).join("|") + " §f" + Math.ceil(hp) + "/" + Math.ceil(max);
        }

        ui.get("squad_hp_" + i).label(line);
    }

    ui.sendToPlayer();
}

function squadMenu(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;

    var id = String(ui.getLast());
    if (id === "close") {
        p.closeUI();
        return;
    }

    var data = readSquad(p);
    if (id === "stats") return statsPanel(c, p, data, "hp");
    if (id === "quick_settings") return quickPanel(c, p, data);
    if (/^quick_[0-2]$/.test(id)) id = quickSlots(data)[Number(id.substring(6))];
    if (id === "targets") return targetPanel(c, p, 0, "");
    if (id === "speed") {
        data.speed = (data.speed + 1) % SPEED_NAMES.length;
        saveSquad(p, data);
    } else if (id === "call") {
        if (!data.units.length) spawnSquad(c, p, data);
        else p.sendActionBar("§eBirlik zaten sahada.");
        startSquad(c, p, data);
    } else if (MODES[id]) {
        if (!data.units.length || (data.mode === "recall" && id !== "recall")) {
            p.sendActionBar("§eÖnce birliği çağır veya geri çağırmanın bitmesini bekle.");
            return;
        }
        if (Number(p.getDimension()) !== data.dim && id !== "recall") {
            p.sendActionBar("§eBirliğin bulunduğu boyuta dön.");
            return;
        }
        if (id === "move" || id === "attack" || id === "patrol") {
            data.pick = id;
            saveSquad(p, data);
            p.closeUI();
            p.sendActionBar(id === "attack" ? "§fDüşmana bakıp sağ tıkla." :
                "§fZemine bakıp sağ tıkla.");
            return;
        }
        setOrder(p, data, id, (id === "guard" || id === "rally") ? position(p) : null, "");
        if (id === "hold") haltSquad(c.getServer(), data);
        startSquad(c, p, data);
    }

    updateSquadUI(c.getServer(), p, data);
}

function aimOrder(c, p, data, order) {
    if (!readyCommander(p, data)) {
        p.sendActionBar("§eÖnce aynı boyutta bir birlik çağır.");
        return;
    }

    if (order !== "move" && order !== "patrol") {
        var trace = p.rayTrace(CFG.hedefMesafesi);
        var target = trace && trace.isEntity() ? trace.getEntity() : null;

        if (!target) target = aimedPlayer(p, CFG.hedefMesafesi);
        if (target && target.isPlayer() && eligible(p, target)) {
            playerAttack(c, p, target);
            return;
        }

        if (hostile(target, data, true) && visible(p.getWorld(), p, target)) {
            setOrder(p, data, "attack", position(p), String(target.getUniqueId()));
            startSquad(c, p, data);
            p.sendActionBar("§cHedef: §f" + target.getName());
            return;
        }

        if (order === "attack") {
            p.sendActionBar("§eGörüşündeki bir düşmana veya oyuncuya nişan al.");
            return;
        }
    }

    var block = p.rayTraceBlock(CFG.hedefMesafesi);
    if (!block || !block.isBlock()) {
        p.sendActionBar("§eYürüme emri için zemine bak.");
        return;
    }

    var hit = block.getBlock();
    var goal = ground(p.getWorld(), {x: hit.x + 0.5, y: hit.y + 1, z: hit.z + 0.5}, 1);
    if (!goal) {
        p.sendActionBar("§eO noktada yürünebilir zemin yok.");
        return;
    }

    if (order === "patrol") {
        var start = ground(p.getWorld(), position(p), 2);
        if (!start || gap(start, goal) < 16) {
            p.sendActionBar("§eDevriye için iki yürünebilir nokta arasında en az 4 blok bırak.");
            return;
        }
        data.route = [start, goal];
        data.routeIndex = 1;
        setOrder(p, data, "patrol", goal, "");
        startSquad(c, p, data);
        p.sendActionBar("§aİki nokta arasında devriye başladı.");
        return;
    }

    setOrder(p, data, "move", goal, "");
    startSquad(c, p, data);
    p.sendActionBar("§aBirlik işaretlenen konuma gidiyor.");
}

function aimedPlayer(owner, reach) {
    var at = position(owner);
    var start = {x: at.x, y: at.y + Number(owner.getEyeHeight()), z: at.z};
    var look = owner.getLook();
    var world = owner.getWorld();
    var entities = world.getEntities(at.x - reach, at.y - reach, at.z - reach,
        at.x + reach, at.y + reach, at.z + reach, true);
    var nearest = null;
    var best = reach + 0.001;

    for (var i = 0; i < entities.size(); i++) {
        var target = entities.get(i);
        if (!eligible(owner, target)) continue;

        var box = target.getBoundingBox();
        var distance = aimBoxDistance(start, look, box, reach);
        if (distance === null || distance >= best) continue;

        var ray = world.rayTraceBlock(start.x, start.y, start.z,
            start.x + look.x * distance, start.y + look.y * distance, start.z + look.z * distance);
        if (ray && ray.isBlock()) continue;
        best = distance;
        nearest = target;
    }
    return nearest;
}

function aimBoxDistance(start, look, box, reach) {
    var near = 0;
    var far = reach;
    var axes = ["x", "y", "z"];
    var mins = [Number(box.minX) - 0.18, Number(box.minY), Number(box.minZ) - 0.18];
    var maxs = [Number(box.maxX) + 0.18, Number(box.maxY), Number(box.maxZ) + 0.18];

    for (var i = 0; i < 3; i++) {
        var origin = start[axes[i]];
        var direction = look[axes[i]];
        if (Math.abs(direction) < 0.00001) {
            if (origin < mins[i] || origin > maxs[i]) return null;
            continue;
        }

        var a = (mins[i] - origin) / direction;
        var b = (maxs[i] - origin) / direction;
        near = Math.max(near, Math.min(a, b));
        far = Math.min(far, Math.max(a, b));
        if (far < near) return null;
    }
    return near;
}

function setOrder(player, data, mode, anchor, target, playerTarget) {
    data.playerTarget = !!playerTarget;
    data.mode = mode;
    data.anchor = anchor;
    data.target = target;
    data.pick = "";
    for (var i = 0; i < data.units.length; i++) {
        if (data.units[i]) data.units[i].nextHit = 0;
    }
    saveSquad(player, data);
}

function position(entity) {
    var p = entity.getPosition();
    return {x: Number(p.x), y: Number(p.y), z: Number(p.z)};
}

function gap(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;
    return dx * dx + dy * dy + dz * dz;
}

function ground(world, point, height) {
    var x = Math.floor(point.x);
    var z = Math.floor(point.z);
    var base = Math.floor(point.y);
    var offsets = [0, 1, -1, 2, -2];

    for (var i = 0; i < offsets.length; i++) {
        if (Math.abs(offsets[i]) > height) continue;
        var y = base + offsets[i];
        if (y < 1 || y > 254) continue;

        var floor = world.getBlock(x, y - 1, z);
        var a = world.getBlock(x, y, z);
        var b = world.getBlock(x, y + 1, z);

        if (floor && floor.isOpaque() && String(floor.getBlockId()) !== "minecraft:magma" &&
            a && a.isAir() && b && b.isAir()) {
            return {x: x + 0.5, y: y, z: z + 0.5};
        }
    }

    return null;
}

function formation(p, yaw, index, back) {
    var side = index % 2 === 0 ? -0.9 : 0.9;
    var row = Math.floor(index / 2);
    var depth = back ? -2.2 - row * 1.6 : (row === 0 ? 0.9 : -0.9);
    return {x: p.x + Math.cos(yaw) * side - Math.sin(yaw) * depth,
        y: p.y, z: p.z + Math.sin(yaw) * side + Math.cos(yaw) * depth};
}

function spawnSquad(c, p, data) {
    var world = p.getWorld();
    var origin = position(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;
    var positions = [];
    var used = {};
    var count = 0;

    for (var i = 0; i < 4; i++) {
        var desired = formation(origin, yaw, i, true);
        var candidates = [desired,
            {x: desired.x + 1.2, y: desired.y, z: desired.z},
            {x: desired.x - 1.2, y: desired.y, z: desired.z},
            {x: desired.x, y: desired.y, z: desired.z + 1.2}];

        for (var j = 0; j < candidates.length; j++) {
            var spawn = ground(world, candidates[j], 2);
            if (!spawn) continue;
            var key = spawn.x + ":" + spawn.z;
            if (used[key] || gap(origin, spawn) < 1) continue;
            used[key] = true;
            positions.push(spawn);
            count++;
            break;
        }
    }

    if (count !== 4) {
        p.send("§eDört asker için arkanda düz ve boş yer bırak.");
        return;
    }

    var created = [];
    try {
        for (var n = 0; n < positions.length; n++) {
            var point = positions[n];
            var npc = world.spawnNpc(CFG.sablon, point.x, point.y, point.z);
            if (!npc) throw new Error("NPC şablonu bulunamadı: " + CFG.sablon);
            created.push(npc);
            npc.setName(NAMES[n]);
            npc.setAIEnabled(true);
            npc.setWander(false);
            npc.setLookAtPlayer(false);
            npc.setLookAround(false);
            npc.canPickUpLoot(false);
            npc.setPathDistance(CFG.takipMesafesi);
            npc.setKillable(true);
            npc.setInvincible(false);
            npc.setMaxHp(squadStat(data, "hp"));
            npc.setHp(squadStat(data, "hp"));
            npc.setRotations(0, Number(p.getYaw()), Number(p.getYaw()));
        }

        data.units = created.map(function (npc, index) {
            return {id: String(npc.getUniqueId()), at: blockPoint(positions[index])};
        });
        data.dim = Number(p.getDimension());
        setOrder(p, data, "follow", null, "");
        p.sendActionBar("§aDört asker çağrıldı.");
    } catch (error) {
        for (var k = 0; k < created.length; k++) created[k].remove();
        data.units = [];
        p.send("§cBirlik çağrılamadı. " + error);
    }
}

function blockPoint(p) {
    return {x: Math.floor(p.x), y: Math.floor(p.y), z: Math.floor(p.z)};
}

function visible(world, a, b) {
    var from = position(a);
    var to = position(b);
    var ray = world.rayTraceBlock(from.x, from.y + a.getEyeHeight(), from.z,
        to.x, to.y + b.getEyeHeight() * 0.8, to.z);
    return !ray || !ray.isBlock();
}

function hostile(entity, data, manual) {
    if (!entity || entity.isPlayer() || !entity.isLivingBase() || entity.getHp() <= 0) return false;

    if (entity.isNpc()) {
        var npcId = String(entity.getNpcId());
        return npcId !== CFG.sablon && npcId !== "codeman_asker" && (CFG.efsaneler.indexOf(npcId) >= 0 ||
            (manual && CFG.efsaneler.length === 0));
    }

    var nbt = entity.getFullData();
    var id = nbt ? String(nbt.getString("id")) : "";
    if (id.indexOf("minecraft:") === 0 && VANILLA_HOSTILES.indexOf(id.substring(10)) >= 0) {
        return true;
    }

    if (id && CFG.modDusmanlari.indexOf(id) >= 0) return true;

    var target = entity.getTarget();
    if (!target) return false;
    if (target.isPlayer()) return true;

    var targetId = String(target.getUniqueId());
    for (var i = 0; i < data.units.length; i++) {
        if (data.units[i] && data.units[i].id === targetId) return true;
    }
    return false;
}

function findGuardTarget(world, npc, anchor, data) {
    var p = position(npc);
    var r = CFG.tarama;
    var nearby = world.getEntities(anchor.x - r, anchor.y - 5, anchor.z - r,
        anchor.x + r, anchor.y + 5, anchor.z + r);
    var best = null;
    var shortest = r * r;

    for (var i = 0; i < nearby.size(); i++) {
        var target = nearby.get(i);
        if (!hostile(target, data, false)) continue;

        var to = position(target);
        var distance = gap(p, to);

        if (distance < shortest && gap(anchor, to) <= r * r &&
            visible(world, npc, target)) {
            best = target;
            shortest = distance;
        }
    }

    return best;
}

function navigator(npc) {
    var entity = npc.getMappetNpc();
    return typeof entity.getNavigator === "function"
        ? entity.getNavigator() : entity.func_70661_as();
}

function stopPath(npc) {
    var path = navigator(npc);
    if (typeof path.clearPath === "function") path.clearPath();
    else path.func_75499_g();
}

function walk(npc, point, speed) {
    var path = navigator(npc);
    return typeof path.tryMoveToXYZ === "function"
        ? path.tryMoveToXYZ(point.x, point.y, point.z, speed)
        : path.func_75492_a(point.x, point.y, point.z, speed);
}

function moveUnit(world, npc, desired, alternate, speed) {
    var p = position(npc);
    var point = ground(world, desired, 2);
    if (point && gap(p, point) < 0.8) return stopPath(npc);
    if (point && walk(npc, point, speed)) return;
    var fallback = ground(world, alternate, 2);
    if (fallback && gap(p, fallback) >= 1 && walk(npc, fallback, speed)) return;
    stopPath(npc);
}

function fightUnit(world, npc, target, unit, now, speed, damage, recentHits) {
    var p = position(npc);
    var to = position(target);
    var yaw = -Math.atan2(to.x - p.x, to.z - p.z) * 180 / Math.PI;
    npc.setRotations(0, yaw, yaw);

    var playerTarget = target.isPlayer();
    var reach = playerTarget ? CFG.oyuncuVurusMesafesi : 2.5;
    var canHit = gap(p, to) <= reach * reach;
    if (canHit && (playerTarget ? playerMeleeVisible(world, npc, target) : visible(world, npc, target))) {
        stopPath(npc);
        var targetId = String(target.getUniqueId());
        if (now >= (unit.nextHit || 0) && now >= (recentHits[targetId] || 0)) {
            recentHits[targetId] = now + CFG.hedefVurusAraligi;
            unit.nextHit = now + CFG.saldiriAraligi;
            npc.swingArm();
            if (playerTarget) {
                target.damage(damage);
            } else {
                target.damageAs(npc, damage);
            }
        }
    } else {
        if (!walk(npc, to, speed)) stopPath(npc);
    }
}

function playerMeleeVisible(world, npc, target) {
    var from = position(npc);
    var to = position(target);
    var box = target.getBoundingBox();
    var middle = (Number(box.minY) + Number(box.maxY)) / 2;
    var upper = Number(box.maxY) - 0.12;
    var eye = from.y + Number(npc.getEyeHeight());
    var centerRay = world.rayTraceBlock(from.x, eye, from.z, to.x, middle, to.z);
    if (!centerRay || !centerRay.isBlock()) return true;

    var upperRay = world.rayTraceBlock(from.x, eye, from.z, to.x, upper, to.z);
    return !upperRay || !upperRay.isBlock();
}

function areaLoaded(world, point) {
    if (!point) return false;

    for (var x = -3; x <= 3; x += 3) {
        for (var z = -3; z <= 3; z += 3) {
            if (!world.getBlock(point.x + x, point.y, point.z + z)) return false;
        }
    }

    return true;
}

function startSquad(c, p, data) {
    var key = sessionKey(p);
    if (!data.units.length || mappet.get(key)) return;

    var name = String(p.getName());
    var id = String(p.getUniqueId());
    var lastUnits = [];
    var frame = 0;
    var recentHits = {};
    mappet.set(key, true);

    function tick(event) {
        var server = event.getServer();
        var owner = server.getPlayer(name);

        if (!owner || String(owner.getUniqueId()) !== id) {
            mappet.set(key, false);
            for (var l = 0; l < lastUnits.length; l++) {
                var last = server.getEntity(lastUnits[l]);
                if (last) stopPath(last);
            }
            return;
        }

        try {
            var squad = readSquad(owner);
            var original = JSON.stringify(squad);
            var world = server.getWorld(squad.dim);

            if (!squad.units.length) {
                mappet.set(key, false);
                return;
            }

            frame++;
            if (!world) {
                event.scheduleScript(CFG.tik, tick);
                return;
            }

            lastUnits = [];
            var at = position(owner);
            var yaw = Number(owner.getYaw()) * Math.PI / 180;
            var now = Number(world.getTotalTime());
            Object.keys(recentHits).forEach(function (id) {
                if (recentHits[id] <= now) delete recentHits[id];
            });
            var sameWorld = Number(owner.getDimension()) === squad.dim && owner.getHp() > 0;
            var target = squad.mode === "attack" ? server.getEntity(squad.target) : null;

            if (squad.mode === "attack" && (!(squad.playerTarget ? validCombatPlayer(owner, target) : hostile(target, squad, true)) ||
                Number(target.getDimension()) !== squad.dim ||
                (!squad.playerTarget && gap(squad.anchor, position(target)) > CFG.takipMesafesi * CFG.takipMesafesi))) {
                squad.mode = "retreat";
                squad.target = "";
                squad.anchor = null;
                target = null;
                owner.sendActionBar("§eHedef kaybedildi. Birlik geri çekiliyor.");
            }

            var speed = CFG.hizlar[squad.speed];
            var any = false;
            var settled = true;

            for (var i = 0; i < squad.units.length; i++) {
                var unit = squad.units[i];
                if (!unit) continue;

                var npc = server.getEntity(unit.id);
                if (!npc) {
                    if (areaLoaded(world, unit.at)) {
                        unit.missing = (unit.missing || 0) + 1;
                        if (unit.missing >= 8) squad.units[i] = null;
                    }
                    if (squad.units[i]) any = true;
                    settled = false;
                    continue;
                }

                if (npc.getHp() <= 0) {
                    squad.units[i] = null;
                    continue;
                }

                if (squad.mode === "recall") {
                    npc.remove();
                    squad.units[i] = null;
                    continue;
                }

                any = true;
                lastUnits.push(unit.id);
                var current = position(npc);
                unit.at = blockPoint(current);
                unit.missing = 0;
                if (!sameWorld) {
                    haltSoldier(npc);
                    settled = false;
                    continue;
                }

                syncSoldierHp(npc, squadStat(squad, "hp"));
                if (squad.mode === "hold") {
                    haltSoldier(npc);
                    continue;
                }
                if (!npc.isAIEnabled()) npc.setAIEnabled(true);

                var base = squad.anchor || at;
                var pursuing = target;
                if (squad.mode === "guard") pursuing = findGuardTarget(world, npc, base, squad);

                if (pursuing) {
                    fightUnit(world, npc, pursuing, unit, now, speed, squadStat(squad, "damage"), recentHits);
                    settled = false;
                    continue;
                }

                var following = squad.mode === "follow" || squad.mode === "retreat";
                var desired = formation(base, yaw, i, following);
                if (gap(current, desired) > 4 && gap(current, base) > 4) settled = false;
                moveUnit(world, npc, desired, base, squad.mode === "retreat" ? speed * 1.12 : speed);
            }

            if (!any) {
                squad.units = [];
                squad.mode = "follow";
                squad.pick = "";
                squad.anchor = null;
                squad.target = "";
            } else if (settled && squad.mode === "move") {
                squad.mode = "guard";
                owner.sendActionBar("§aBirlik ulaştı. Mevziyi koruyor.");
            } else if (settled && squad.mode === "patrol" && squad.route) {
                squad.routeIndex = 1 - squad.routeIndex;
                squad.anchor = squad.route[squad.routeIndex];
            } else if (settled && squad.mode === "rally") {
                squad.mode = "hold";
                owner.sendActionBar("§aBirlik toplandı ve konumunu tutuyor.");
            } else if (settled && squad.mode === "retreat") {
                squad.mode = "follow";
            }

            if (JSON.stringify(squad) !== original) saveSquad(owner, squad);
            if (frame % 2 === 0 || !any) updateSquadUI(server, owner, squad);
            if (any) event.scheduleScript(CFG.tik, tick);
            else mappet.set(key, false);
        } catch (error) {
            mappet.set(key, false);
            owner.send("§cBirlik döngüsü durdu. " + error);
        }
    }

    c.scheduleScript(CFG.tik, tick);
}
function validCombatPlayer(owner, target) {
    if (!target || !target.isPlayer() || target.isSame(owner) || target.getHp() <= 0 ||
        Number(owner.getDimension()) !== Number(target.getDimension())) return false;
    var mode = Number(target.getGameMode());
    return mode === 0 || mode === 2;
}

function eligible(owner, target) {
    return validCombatPlayer(owner, target) && gap(position(owner), position(target)) <= 2500;
}

function readyCommander(p, data) {
    return p.getHp() > 0 && data.units.some(function (unit) { return !!unit; }) &&
        data.mode !== "recall" && data.dim === Number(p.getDimension());
}

function playerAttack(c, p, target) {
    var data = readSquad(p);
    if (!readyCommander(p, data)) {
        p.send("§eBu boyutta komuta edebileceğin birliğin yok.");
        return false;
    }
    if (!eligible(p, target)) {
        p.send("§e50 blok içinde Survival veya Adventure oyuncusu seç.");
        return false;
    }

    setOrder(p, data, "attack", position(p), String(target.getUniqueId()), true);
    startSquad(c, p, data);
    p.sendActionBar("§cBirlik hedefi: §f" + target.getName());
    return true;
}

function targetPanel(c, p, requested, selected) {
    var at = position(p);
    var world = p.getWorld();
    var list = world.getEntities(at.x - 50, at.y - 50, at.z - 50,
        at.x + 50, at.y + 50, at.z + 50, true);
    var rows = [];
    for (var i = 0; i < list.size(); i++) {
        var target = list.get(i);
        if (eligible(p, target)) rows.push({
            id: String(target.getUniqueId()), name: String(target.getName()),
            distance: Math.sqrt(gap(at, position(target)))
        });
    }
    rows.sort(function (a, b) { return a.distance - b.distance; });
    var pages = Math.max(1, Math.ceil(rows.length / 5));
    var page = Math.max(0, Math.min(requested, pages - 1));
    var chosen = rows.filter(function (row) { return row.id === selected; })[0];
    var visibleRows = rows.slice(page * 5, page * 5 + 5);
    var ui = mappet.createUI(c, "targetHandler").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff1f4166 | 0, 0xff0a1427 | 0);
    g.rect(0, 0, 392, 2, 0xff5dcaff | 0);
    g.text("BİRLİK / HEDEF SEÇİMİ", 16, 15, 0xffeef8ff | 0);
    g.text("50 blok   /   " + rows.length + " oyuncu", 16, 35, 0xffa1bad8 | 0);
    g.rect(227, 55, 150, 132, 0xff162d49 | 0);
    g.text("SEÇİLEN OYUNCU", 235, 67, 0xff85ccff | 0);
    g.text(chosen ? chosen.name : "Oyuncu seç", 235, 91, 0xffffffff | 0);
    g.text(chosen ? Math.round(chosen.distance) + " blok" : "—", 235, 109, 0xffb4cbe5 | 0);
    if (!visibleRows.length) g.text("Menzilde oyuncu yok.", 16, 75, 0xffa1bad8 | 0);
    for (var j = 0; j < visibleRows.length; j++) {
        var row = visibleRows[j];
        textButton(ui, "pick_" + j, row.name + "   " + Math.round(row.distance) + " b.",
            16, 57 + 26 * j, 200, row.id === selected ? 0xff2c75a9 : 0xff213b60);
    }
    textButton(ui, "strike", "Saldırı Emri Ver", 235, 144, 132, 0xff2c6399);
    textButton(ui, "prev", "<", 16, 200, 38, 0xff213b60);
    g.text((page + 1) + " / " + pages, 65, 207, 0xffbbd7f7 | 0);
    textButton(ui, "next", ">", 113, 200, 38, 0xff213b60);
    textButton(ui, "refresh", "Listeyi Yenile", 164, 200, 98, 0xff213b60);
    textButton(ui, "back", "Komuta Dön", 269, 200, 108, 0xff213b60);
    g.text("Önce oyuncuyu seç, ardından saldırı emrini ver.", 16, 241, 0xffabcbe4 | 0);
    mappet.set(sessionKey(p) + ".targets", JSON.stringify({
        page: page, selected: chosen ? chosen.id : "", rows: visibleRows
    }));
    p.openUI(ui);
}

function targetHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;
    var raw = mappet.get(sessionKey(p) + ".targets");
    if (!raw) return;
    var view = JSON.parse(String(raw));
    var id = String(ui.getLast());
    if (id === "back") return openSquad(c, p, readSquad(p));
    if (id === "strike") {
        if (!view.selected) return p.sendActionBar("§eÖnce listeden bir oyuncu seç.");
        if (playerAttack(c, p, c.getServer().getEntity(view.selected))) {
            return openSquad(c, p, readSquad(p));
        }
    } else if (/^pick_[0-4]$/.test(id)) {
        var row = view.rows[Number(id.substring(5))];
        if (row) view.selected = row.id;
    } else if (id === "prev") view.page--;
    else if (id === "next") view.page++;
    else if (id !== "refresh") return;
    targetPanel(c, p, view.page, view.selected);
}

function birlikSohbet(c) {
    var p = c.getPlayer();
    if (!p) return;
    var words = String(c.getValue("message") || "").trim().split(/\s+/);
    var command = words[0].toLowerCase();
    var orders = {"!takip":"follow", "!koru":"guard", "!dur":"hold",
        "!toplan":"rally", "!cekil":"retreat", "!dagil":"recall"};
    if (!Object.prototype.hasOwnProperty.call(orders, command)) return;
    var data = readSquad(p);
    if (!readyCommander(p, data)) return;
    c.cancel();
    var order = orders[command];
    setOrder(p, data, order, order === "guard" || order === "rally" ? position(p) : null, "");
    if (order === "hold") haltSquad(c.getServer(), data);
    startSquad(c, p, data);
    p.sendActionBar("§dBirlik emri: §f" + MODES[order]);
}

function quickSlots(data) {
    var defaults = ["follow", "rally", "hold"];
    var result = defaults.slice();
    for (var i = 0; i < result.length; i++) {
        if (data.quick && QUICK.indexOf(data.quick[i]) >= 0) result[i] = data.quick[i];
    }
    return result;
}

function quickPanel(c, p, data) {
    var ui = mappet.createUI(c, "quickHandler").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff1b3d62 | 0, 0xff091426 | 0);
    g.rect(0, 0, 392, 2, 0xff62c7ff | 0);
    g.text("Herobrine / Hızlı Emirler", 16, 15, 0xffedf7ff | 0);
    g.text("Değiştir'e basarak yuvaya bir emir ata.", 16, 36, 0xffa1bad8 | 0);

    var slots = quickSlots(data);
    for (var i = 0; i < slots.length; i++) {
        var y = 58 + i * 49;
        g.rect(16, y, 360, 41, 0xff152b48 | 0);
        g.text("YUVA " + (i + 1), 25, y + 7, 0xff82c9ff | 0);
        g.text(QUICK_NAMES[slots[i]], 25, y + 22, 0xffffffff | 0);
        textButton(ui, "slot_" + i, "Değiştir", 264, y + 10, 100, 0xff295988);
    }

    textButton(ui, "quick_back", "Komuta Dön", 251, 221, 125, 0xff213b60);
    p.openUI(ui);
}

function quickHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;
    var data = readSquad(p);
    var action = String(ui.getLast());
    if (action === "quick_back") return openSquad(c, p, data);
    if (!/^slot_[0-2]$/.test(action)) return;
    var index = Number(action.substring(5));
    data.quick = quickSlots(data);
    data.quick[index] = QUICK[(QUICK.indexOf(data.quick[index]) + 1) % QUICK.length];
    saveSquad(p, data);
    quickPanel(c, p, data);
}

function haltSquad(server, data) {
    for (var i = 0; i < data.units.length; i++) {
        var unit = data.units[i];
        var npc = unit ? server.getEntity(unit.id) : null;
        if (npc && npc.getHp() > 0) haltSoldier(npc);
    }
}

function haltSoldier(npc) {
    if (npc.isAIEnabled()) npc.setAIEnabled(false);
    if (npc.getTarget()) npc.setTarget(null);
    stopPath(npc);
    var motion = npc.getMotion();
    npc.setMotion(0, Number(motion.y), 0);
}

function squadStat(data, field) {
    var defaults = field === "hp" ? CFG.can : CFG.hasar;
    var stored = data.stats && data.stats[field];
    if (typeof stored !== "number" || !isFinite(stored)) return defaults;
    return Math.max(1, Math.min(field === "hp" ? 200 : 40, Math.round(stored)));
}

function syncSoldierHp(npc, maximum) {
    var oldMax = Number(npc.getMaxHp());
    if (oldMax === maximum) return;
    var hp = Number(npc.getHp());
    var fraction = Math.min(1, hp / Math.max(1, oldMax));
    npc.setMaxHp(maximum);
    npc.setHp(Math.min(maximum, Math.max(0.5, fraction * maximum)));
}

function statsPanel(c, player, data, field) {
    var hp = field === "hp";
    var ui = mappet.createUI(c, "statsHandler").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff18385d | 0, 0xff0a1323 | 0);
    g.rect(0, 0, 392, 2, 0xff64caff | 0);
    g.text("HEROBRINE / BİRLİK AYARLARI", 16, 15, 0xffeaf6ff | 0);
    textButton(ui, "stat_hp", "Can", 16, 40, 176, hp ? 0xff2c75a9 : 0xff213b60);
    textButton(ui, "stat_damage", "Hasar", 200, 40, 176, hp ? 0xff213b60 : 0xff2c75a9);
    g.rect(16, 74, 360, 135, 0xff142944 | 0);
    g.text(hp ? "MAKSİMUM CAN" : "VURUŞ HASARI", 25, 86, 0xff9cdaff | 0);
    g.text(squadStat(data, field) + " HP   /   " + (hp ? "1–200 HP" : "1–40 HP"),
        25, 108, 0xffffffff | 0);
    g.text(hp ? "Mevcut can yüzdesi korunur." : "Değer, bir sonraki vuruşta uygulanır.",
        25, 136, 0xffb4cbe5 | 0);

    var steps = [-10, -1, 1, 10];
    for (var i = 0; i < steps.length; i++) {
        var step = steps[i];
        textButton(ui, "adjust_" + field + "_" + i, (step > 0 ? "+" : "") + step,
            25 + i * 87, 172, 80, step > 0 ? 0xff285582 : 0xff213b60);
    }
    textButton(ui, "stats_back", "Komuta Dön", 254, 224, 122, 0xff285582);
    player.openUI(ui);
}

function statsHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ui = p.getUIContext();
    if (!ui || ui.isClosed()) return;
    var action = String(ui.getLast());
    var data = readSquad(p);
    if (action === "stats_back") return openSquad(c, p, data);
    if (action === "stat_hp" || action === "stat_damage") {
        return statsPanel(c, p, data, action.substring(5));
    }

    var match = /^adjust_(hp|damage)_([0-3])$/.exec(action);
    if (!match) return;
    var field = match[1];
    var step = [-10, -1, 1, 10][Number(match[2])];
    var value = squadStat(data, field) + step;
    if (!data.stats) data.stats = {};
    data.stats[field] = Math.max(1, Math.min(field === "hp" ? 200 : 40, value));
    saveSquad(p, data);
    startSquad(c, p, data);
    statsPanel(c, p, data, field);
}