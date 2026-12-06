var SEKME_COOLDOWN_MS = 5000;
var SEKME_MAX_TICKS = 100;
var SEKME_FORWARD = 1.18;
var SEKME_VERTICAL_FORWARD = 0.32;
var SEKME_LIFT = 0.65;
var SEKME_EXTRA_LIFT = 0.45;
var SEKME_PREFIX = "eternal.sekme_asasi.";

function main(c) {
    var player = c.getPlayer();
    if (!player || player.getHp() <= 0) return;

    var id = String(player.getUniqueId());
    var key = SEKME_PREFIX + id;
    var now = Date.now();
    var remaining = Number(mappet.get(key + ".ready")) - now;

    if (remaining > 0) {
        player.sendActionBar("§7Sekme Asası hazır değil. §f" +
            Math.ceil(remaining / 1000) + " sn");
        return;
    }

    if (!player.isOnGround() || player.getMount()) {
        player.sendActionBar("§eAsayı kullanmak için yere basmalısın.");
        return;
    }

    var yaw = Number(player.getYaw()) * Math.PI / 180;
    var aim = Math.max(0, Math.min(1, Number(player.getLook().y)));
    var forwardX = -Math.sin(yaw);
    var forwardZ = Math.cos(yaw);
    var speed = SEKME_FORWARD + (SEKME_VERTICAL_FORWARD - SEKME_FORWARD) * aim;
    var lift = SEKME_LIFT + SEKME_EXTRA_LIFT * aim;
    var position = player.getPosition();
    var token = String(now);

    player.setMotion(forwardX * speed, lift, forwardZ * speed);
    player.getMinecraftPlayer().field_70133_I = true;
    player.setFallDistance(0);

    mappet.set(key + ".ready", now + SEKME_COOLDOWN_MS);
    mappet.set(key + ".active", token);

    c.setValue("sekmeKey", key);
    c.setValue("sekmeToken", token);
    c.setValue("sekmeId", id);
    c.setValue("sekmeName", String(player.getName()));
    c.setValue("sekmeDim", Number(player.getDimension()));
    c.setValue("sekmeFrame", 0);
    c.setValue("sekmeAirborne", 0);
    c.setValue("sekmeX", Number(position.x));
    c.setValue("sekmeY", Number(position.y));
    c.setValue("sekmeZ", Number(position.z));
    c.setValue("sekmeForwardX", forwardX);
    c.setValue("sekmeForwardZ", forwardZ);
    c.scheduleScript("sekmeTick", 1);

    var world = player.getWorld();
    var x = position.x;
    var y = position.y;
    var z = position.z;

    sekmeRing(world, "endRod", "fireworksSpark", x, y + 0.12, z, 0.48, 16, 0);
    sekmeParticles(world, "cloud", x, y + 0.10, z, 16, 0.25, 0.06, 0.25, 0.045);
    sekmeParticles(world, "fireworksSpark", x - forwardX * 0.35, y + 0.28,
        z - forwardZ * 0.35, 10, 0.19, 0.15, 0.19, 0.05);

    world.playSound("minecraft:block.slime.place", x, y, z, 0.85, 0.75);
    world.playSound("minecraft:entity.firework.launch", x, y, z, 0.85, 1.25);
    player.sendActionBar("§b§lSEKME!");
}

function sekmeTick(c) {
    var key = String(c.getValue("sekmeKey"));
    var token = String(c.getValue("sekmeToken"));
    if (String(mappet.get(key + ".active")) !== token) return;

    var player = c.getServer().getPlayer(String(c.getValue("sekmeName")));

    if (!player ||
        String(player.getUniqueId()) !== String(c.getValue("sekmeId")) ||
        Number(player.getDimension()) !== Number(c.getValue("sekmeDim")) ||
        player.getHp() <= 0 || player.getMount()) {
        mappet.set(key + ".active", "");
        return;
    }

    var frame = Number(c.getValue("sekmeFrame")) + 1;
    var ground = player.isOnGround();
    var airborne = Number(c.getValue("sekmeAirborne")) === 1;
    var world = player.getWorld();
    var pos = player.getPosition();

    if (!ground && !airborne) {
        airborne = true;
        c.setValue("sekmeAirborne", 1);
    }

    player.setFallDistance(0);

    if (airborne && ground) {
        mappet.set(key + ".active", "");
        sekmeLanding(c, world, pos);
        return;
    }

    if (frame >= SEKME_MAX_TICKS || (!airborne && frame >= 10)) {
        mappet.set(key + ".active", "");
        return;
    }

    c.setValue("sekmeFrame", frame);
    c.scheduleScript("sekmeTick", 1);

    if (frame === 2 || frame === 4) {
        var x = Number(c.getValue("sekmeX"));
        var y = Number(c.getValue("sekmeY")) + 0.12;
        var z = Number(c.getValue("sekmeZ"));

        if (frame === 2) {
            sekmeRing(world, "fireworksSpark", "witchMagic",
                x, y, z, 0.95, 20, 0.15);
        } else {
            sekmeRing(world, "cloud", "endRod",
                x, y, z, 1.55, 24, 0.30);
        }
    }

    if (airborne && frame % 2 === 0 && frame <= 40) {
        sekmeTrail(world, pos, frame,
            Number(c.getValue("sekmeForwardX")),
            Number(c.getValue("sekmeForwardZ")));
    }
}

function sekmeTrail(world, pos, frame, forwardX, forwardZ) {
    var motionAngle = frame * 0.48;
    var x = pos.x - forwardX * 0.24;
    var z = pos.z - forwardZ * 0.24;
    var side = Math.cos(motionAngle) * 0.36;
    var rise = Math.sin(motionAngle) * 0.28;
    var sideX = forwardZ * side;
    var sideZ = -forwardX * side;

    sekmeParticles(world, "endRod", x + sideX, pos.y + 0.52 + rise, z + sideZ,
        2, 0.04, 0.04, 0.04, 0.01);
    sekmeParticles(world, "witchMagic", x - sideX, pos.y + 0.52 - rise, z - sideZ,
        2, 0.04, 0.04, 0.04, 0.01);

    if (frame % 4 === 0) {
        sekmeParticles(world, "fireworksSpark", x, pos.y + 0.38, z,
            5, 0.14, 0.15, 0.14, 0.025);
    }
}

function sekmeLanding(c, world, pos) {
    var x = Number(pos.x);
    var y = Number(pos.y);
    var z = Number(pos.z);

    world.playSound("minecraft:block.slime.place", x, y, z, 0.85, 0.60);
    sekmeRing(world, "cloud", "crit", x, y + 0.12, z, 0.68, 16, 0.10);
    sekmeParticles(world, "cloud", x, y + 0.15, z,
        14, 0.34, 0.09, 0.34, 0.045);

    var dimension = Number(world.getDimensionId());
    c.scheduleScript(2, function (event) {
        var landingWorld = event.getServer().getWorld(dimension);
        if (!landingWorld) return;

        sekmeRing(landingWorld, "witchMagic", "endRod",
            x, y + 0.15, z, 1.25, 20, 0.25);
    });
}

function sekmeRing(world, primaryName, accentName, x, y, z, radius, count, offset) {
    var primary = mappet.getParticleType(primaryName);
    var accent = mappet.getParticleType(accentName);

    for (var i = 0; i < count; i++) {
        var particle = i % 4 === 0 && accent ? accent : primary;
        if (!particle) continue;

        var angle = offset + i * Math.PI * 2 / count;
        world.spawnParticles(particle, false,
            x + Math.cos(angle) * radius, y, z + Math.sin(angle) * radius,
            1, 0, 0, 0, 0, 0);
    }
}

function sekmeParticles(world, name, x, y, z, count, dx, dy, dz, speed) {
    var particle = mappet.getParticleType(name);
    if (!particle) return;

    world.spawnParticles(particle, false, x, y, z, count, dx, dy, dz, speed, 0);
}