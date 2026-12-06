var PORTAL_PREFIX = "eternal.portal.pair.";
var PORTAL_ACCESS = "eternal.portal.access";
var PORTAL_REACH = 32;
var PORTAL_TICK = 3;
var PORTAL_RADIUS = 0.95;
var PORTAL_MIN_DISTANCE = 4;

function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var data = portalData(player);

    if (data.step === 0) {
        openPortalMenu(c, player, data);
        return;
    }

    if (player.isSneaking()) {
        data.step = 0;
        data.pending = null;
        savePortalData(player, data);
        openPortalMenu(c, player, data);
        return;
    }

    var world = player.getWorld();
    var click = player.getDimension() + ":" + world.getTotalTime();
    if (data.click === click) return;

    data.click = click;
    savePortalData(player, data);

    var hit = player.rayTraceBlock(PORTAL_REACH);
    if (!hit || !hit.isBlock()) {
        player.sendActionBar("§eDüz bir zemin bloğuna bakıp sağ tıkla.");
        return;
    }

    var block = hit.getBlock();
    var point = {
        x: Math.floor(block.x) + 0.5,
        y: Math.floor(block.y) + 1,
        z: Math.floor(block.z) + 0.5,
        dim: Number(player.getDimension()),
        yaw: Number(player.getYaw()) * Math.PI / 180
    };

    if (!portalReady(world, point)) {
        player.sendActionBar("§ePortal için sağlam zemin ve üstünde iki boş blok gerekli.");
        return;
    }

    if (data.step === 1) {
        data.pending = point;
        data.step = 2;
        savePortalData(player, data);
        portalFlash(world, point);
        player.sendActionBar("§dA seçildi. §fB noktasında sağ tıkla.");
        return;
    }

    var first = data.pending;
    if (!first || first.dim !== point.dim) {
        player.sendActionBar("§eİki portalı aynı boyutta kurmalısın.");
        return;
    }

    if (portalDistance(first, point) < PORTAL_MIN_DISTANCE) {
        player.sendActionBar("§eA ve B arasında en az 4 blok bırak.");
        return;
    }

    if (!portalReady(world, first)) {
        player.sendActionBar("§eA noktası kapalı veya yüklü değil. A noktasına yaklaş.");
        return;
    }

    data.a = first;
    data.b = point;
    data.step = 0;
    data.pending = null;
    data.token = String(Java.type("java.util.UUID").randomUUID());

    savePortalData(player, data);
    runPortalPair(c, player, data.token);
    portalFlash(world, point);
    openPortalMenu(c, player, data);
}

function portalKey(player) {
    return PORTAL_PREFIX + player.getUniqueId();
}

function portalData(player) {
    var saved = mappet.get(portalKey(player));

    if (saved) return JSON.parse(String(saved));

    return {
        step: 0,
        pending: null,
        a: null,
        b: null,
        token: "",
        click: ""
    };
}

function savePortalData(player, data) {
    mappet.set(portalKey(player), JSON.stringify(data));
}

function portalEveryone(player) {
    return Number(player.getStates().getNumber(PORTAL_ACCESS)) === 1;
}

function openPortalMenu(c, player, data) {
    var everyone = portalEveryone(player);
    var linked = !!(data.a && data.b);
    var status = linked ? "BAĞLI" : "BEKLEMEDE";
    var subtitle = "İki nokta seçerek bağlantıyı kur.";

    if (linked) {
        subtitle = portalDistance(data.a, data.b).toFixed(1) +
            " blok uzaklık  |  İki yönlü geçiş";

        if (data.a.dim !== Number(player.getDimension())) {
            status = "BAŞKA BOYUTTA";
        } else if (!portalReady(player.getWorld(), data.a) ||
                   !portalReady(player.getWorld(), data.b)) {
            status = "DURAKLATILDI";
            subtitle = "Portallardan biri kapalı veya yüklü değil.";
        }
    }

    var ui = mappet.createUI(c, "portalMenu").background();
    var panel = ui.graphics();
    panel.rxy(0.5, 0.5).wh(302, 184).anchor(0.5);
    panel.gradient(0, 0, 302, 184, 0xff211b35 | 0, 0xff101422 | 0);
    panel.gradient(0, 0, 302, 2, 0xffae82ff | 0, 0xffffac64 | 0, true);
    panel.text("PORTAL ÇİFTİ", 14, 13, 0xfff5efff | 0);
    panel.text(status, 288, 13, (status === "BAĞLI" ? 0xff70e8b8 : 0xffbdafcb) | 0, 1, 0);
    panel.text(subtitle, 14, 29, 0xffc1b6d7 | 0);

    drawPortalCard(panel, 14, "A  /  MOR PORTAL", data.a, 0xffb89aff);
    drawPortalCard(panel, 156, "B  /  TURUNCU PORTAL", data.b, 0xffffaf72);

    panel.text("GEÇİŞ İZNİ", 14, 94, 0xffc1b6d7 | 0);
    portalButton(ui, "owner", "Sadece Ben", 14, 107, 134, !everyone, 0x594178);
    portalButton(ui, "everyone", "Herkes", 156, 107, 132, everyone, 0x594178);
    portalButton(ui, "place", linked ? "Yeniden Kur" : "Portal Kur",
        14, 137, 100, true, 0x594178);
    portalButton(ui, "unlink", "Bağlantıyı Kes",
        120, 137, 96, linked, 0x6a344e);
    portalButton(ui, "close", "Kapat", 222, 137, 66, false, 0x3a3c54);

    panel.text("Kurulumda Shift + sağ tık ile iptal edebilirsin.",
        14, 168, 0xffa499ba | 0);

    player.openUI(ui);
}

function drawPortalCard(panel, x, title, point, color) {
    panel.rect(x, 46, 132, 39, 0xff111424 | 0);
    panel.rect(x, 46, 2, 39, color | 0);
    panel.text(title, x + 10, 54, color | 0);

    var position = point
        ? Math.floor(point.x) + ", " + point.y + ", " + Math.floor(point.z)
        : "Henüz kurulmadı";

    panel.text(position, x + 10, 69, 0xffdfd8ec | 0);
}

function portalButton(ui, id, label, x, y, width, active, color) {
    var button = ui.button(label);
    button.background(((active ? color : 0x292a3d) | 0xff000000) | 0);
    button.id("portal_" + id).rx(0.5, x - 151).ry(0.5, y - 92).wh(width, 22);
}

function portalMenu(c) {
    var player = c.getPlayer();
    if (!player) return;

    var ui = player.getUIContext();
    if (!ui || ui.isClosed()) return;

    var data = portalData(player);
    var action = String(ui.getLast());

    if (action === "portal_close") {
        player.closeUI();
        return;
    }

    if (action === "portal_place") {
        data.step = 1;
        data.pending = null;
        savePortalData(player, data);
        player.closeUI();
        player.sendActionBar("§dA portalı için bir zemin bloğuna sağ tıkla.");
        return;
    }

    if (action === "portal_owner" || action === "portal_everyone") {
        player.getStates().setNumber(PORTAL_ACCESS, action === "portal_everyone" ? 1 : 0);
    } else if (action === "portal_unlink") {
        data.a = null;
        data.b = null;
        data.pending = null;
        data.step = 0;
        data.token = "";
        savePortalData(player, data);
    } else {
        return;
    }

    openPortalMenu(c, player, data);
}

function portalDistance(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function portalReady(world, p) {
    var x = Math.floor(p.x);
    var z = Math.floor(p.z);
    if (p.y < 1 || p.y > 254) return false;

    var floor = world.getBlock(x, p.y - 1, z);
    var feet = world.getBlock(x, p.y, z);
    var head = world.getBlock(x, p.y + 1, z);

    return !!(floor && floor.isOpaque() &&
        String(floor.getBlockId()) !== "minecraft:magma" &&
        feet && feet.isAir() && head && head.isAir());
}

function runPortalPair(c, player, token) {
    var key = portalKey(player);
    var ownerId = String(player.getUniqueId());
    var ownerName = String(player.getName());
    var phase = 0;
    var visualFrame = 0;
    var locked = {};

    function tick(event) {
        var saved = mappet.get(key);
        if (!saved) return;

        var data = JSON.parse(String(saved));
        if (data.token !== token) return;

        var owner = event.getServer().getPlayer(ownerName);
        if (!owner || String(owner.getUniqueId()) !== ownerId) {
            mappet.set(key, "");
            return;
        }

        try {
            if (Number(owner.getDimension()) === data.a.dim) {
                var world = owner.getWorld();

                if (portalReady(world, data.a) && portalReady(world, data.b)) {
                    drawPortalRing(world, data.a, "portal", phase);
                    drawPortalRing(world, data.b, "flame", -phase);
                    if (visualFrame++ % 4 === 0) {
    drawPortalSurface(world, data.a, 0xffbd84ff | 0);
    drawPortalSurface(world, data.b, 0xffffa45c | 0);
}

                    var inside = {};
                    var everyone = portalEveryone(owner);
                    transferPortal(world, data.a, data.b, ownerId, everyone, locked, inside);
                    transferPortal(world, data.b, data.a, ownerId, everyone, locked, inside);

                    for (var id in locked) {
                        if (!inside[id]) delete locked[id];
                    }

                    phase = (phase + 0.22) % (Math.PI * 2);
                }
            }

            event.scheduleScript(PORTAL_TICK, tick);
        } catch (error) {
            data.a = null;
            data.b = null;
            data.token = "";
            savePortalData(owner, data);
            owner.send("§cPortal bağlantısı kapandı: " + error);
        }
    }

    c.scheduleScript(PORTAL_TICK, tick);
}

function transferPortal(world, from, to, ownerId, everyone, locked, inside) {
    var nearby = world.getEntities(
        from.x - PORTAL_RADIUS, from.y - 0.45, from.z - PORTAL_RADIUS,
        from.x + PORTAL_RADIUS, from.y + 2.2, from.z + PORTAL_RADIUS
    );

    for (var i = 0; i < nearby.size(); i++) {
        var target = nearby.get(i);
        if (!target.isPlayer() || target.getHp() <= 0 || target.getMount()) continue;

        var id = String(target.getUniqueId());
        if (!everyone && id !== ownerId) continue;

        var pos = target.getPosition();
        var dx = pos.x - from.x;
        var dz = pos.z - from.z;

        if (dx * dx + dz * dz > PORTAL_RADIUS * PORTAL_RADIUS ||
            pos.y < from.y - 0.45 || pos.y > from.y + 1.1) continue;

        inside[id] = true;
        if (locked[id]) continue;

        locked[id] = true;
        target.setPosition(to.x, to.y, to.z);
        target.setMotion(0, 0, 0);
        target.setFallDistance(0);
        portalFlash(world, from);
        portalFlash(world, to);
    }
}

function drawPortalRing(world, point, particleName, phase) {
    var particle = mappet.getParticleType(particleName);
    if (!particle) return;

    var sideX = Math.cos(point.yaw);
    var sideZ = Math.sin(point.yaw);

    for (var i = 0; i < 12; i++) {
        var angle = phase + i * Math.PI / 6;
        var horizontal = Math.cos(angle) * 0.7;

        world.spawnParticles(particle, false,
            point.x + horizontal * sideX,
            point.y + 1.05 + Math.sin(angle) * 1.0,
            point.z + horizontal * sideZ,
            1, 0, 0, 0, 0, 0);
    }
}

function portalFlash(world, point) {
    var particle = mappet.getParticleType("cloud");
    if (!particle) return;

    world.spawnParticles(particle, false,
        point.x, point.y + 0.85, point.z,
        12, 0.34, 0.55, 0.34, 0.04, 0);
}function drawPortalSurface(world, point, color) {
    var tag = mappet.createCompound();

    tag.setString("Name", "blockbuster.image");
    tag.setString("Texture", "minecraft:textures/entity/end_portal.png");
    tag.setInt("Color", color);
    tag.setBoolean("Lighting", false);
    tag.setBoolean("Shaded", false);

    var morph = mappet.createMorph(tag);
    if (!morph) return;

    world.displayMorph(
        morph, PORTAL_TICK * 4 + 1,
        point.x, point.y + 1.05, point.z,
        point.yaw * 180 / Math.PI, 0, 48
    );
}