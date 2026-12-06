var HOOK_RANGE = 18;
var PULL_TICKS = 40;
var COOLDOWN_SECONDS = 8;
var REQUIRED_FACTION = "";
var HOOK_PREFIX = "eternal.chain_hook.";

function main(c) {
    var player = c.getPlayer();
    if (!player || player.getHp() <= 0 || player.getMount()) return;

    var casterId = String(player.getUniqueId());
    var cooldownKey = HOOK_PREFIX + "cooldown." + casterId;
    var now = Date.now();
    var remaining = Number(mappet.get(cooldownKey)) - now;

    if (remaining > 0) {
        player.sendActionBar("§7Kanca hazır değil. §f" + Math.ceil(remaining / 1000) + " sn");
        return;
    }

    var hit = player.rayTrace(HOOK_RANGE);
    var target = hit && hit.isEntity() ? hit.getEntity() : null;

    if (!target || !target.isPlayer() ||
        String(target.getUniqueId()) === casterId || target.getHp() <= 0) {
        player.sendActionBar("§eMenzildeki bir oyuncuya nişan al.");
        return;
    }

    if (REQUIRED_FACTION &&
        (!player.getFactions().contains(REQUIRED_FACTION) ||
         !target.getFactions().contains(REQUIRED_FACTION))) {
        player.sendActionBar("§cKancayı sadece ekibindeki oyuncularda kullanabilirsin.");
        return;
    }

    if (target.isSneaking() || target.getMount()) {
        player.sendActionBar("§eHedef şu anda çekilemiyor.");
        return;
    }

    var world = player.getWorld();
    var casterPoint = hookPoint(player);
    var targetPoint = hookPoint(target);

    if (chainBlocked(world, casterPoint, targetPoint)) {
        player.sendActionBar("§eKancanın önünde engel var.");
        return;
    }

    var targetId = String(target.getUniqueId());
    var casterName = String(player.getName());
    var targetName = String(target.getName());
    var dimension = Number(player.getDimension());
    var lockKey = HOOK_PREFIX + "target." + targetId;
    var currentLock = String(mappet.get(lockKey)).split(":");

    if (Number(currentLock[0]) > now) {
        player.sendActionBar("§eBu oyuncu zaten bir zincirle çekiliyor.");
        return;
    }

    var lock = (now + 6000) + ":" + casterId;
    var frame = 0;
    var stalled = 0;
    var previous = null;

    mappet.set(lockKey, lock);
    mappet.set(cooldownKey, now + COOLDOWN_SECONDS * 1000);

    player.sendActionBar("§bZincir takıldı §f" + targetName);
    target.sendActionBar("§b" + casterName + " seni çekiyor. §7İptal etmek için Shift.");
    world.playSound("minecraft:block.anvil.land",
        targetPoint.x, targetPoint.y, targetPoint.z, 0.45, 1.65);
    drawChain(world, casterPoint, targetPoint, 0);

    function finish(caster, message) {
        if (String(mappet.get(lockKey)) === lock) {
            mappet.set(lockKey, "");
        }

        if (caster && message) caster.sendActionBar(message);
    }

    function pull(event) {
        if (String(mappet.get(lockKey)) !== lock) return;

        var server = event.getServer();
        var caster = server.getPlayer(casterName);
        var pulled = server.getPlayer(targetName);

        if (!validHookPlayer(caster, casterId, dimension) ||
            !validHookPlayer(pulled, targetId, dimension)) {
            finish(caster, "§7Zincir koptu.");
            return;
        }

        if (pulled.isSneaking()) {
            finish(caster, "§7Oyuncu zinciri bıraktı.");
            return;
        }

        try {
            var scene = caster.getWorld();
            var a = caster.getPosition();
            var b = pulled.getPosition();
            var dx = a.x - b.x;
            var dy = a.y - b.y;
            var dz = a.z - b.z;
            var flat = Math.sqrt(dx * dx + dz * dz);
            var distance = Math.sqrt(flat * flat + dy * dy);

            if (distance > HOOK_RANGE + 1) {
                finish(caster, "§7Hedef menzilden çıktı.");
                return;
            }

            if (flat <= 1.8 && Math.abs(dy) <= 0.95) {
                applyHookMotion(pulled, 0, Math.max(-0.12, pulled.getMotion().y), 0);
                pulled.setFallDistance(0);
                scene.playSound("minecraft:entity.item.pickup", b.x, b.y, b.z, 0.8, 1.2);
                finish(caster, "§aOyuncu yanına çekildi.");
                return;
            }

            var from = hookPoint(caster);
            var to = hookPoint(pulled);
            var blocked = chainBlocked(scene, from, to);
            var lift = dy > 1.1 && (blocked || flat < 2.4);
            var liftPoint = {x: to.x, y: to.y + 0.85, z: to.z};

            if ((blocked && !lift) || (lift && chainBlocked(scene, to, liftPoint))) {
                finish(caster, "§eEngel yüzünden zincir bırakıldı.");
                return;
            }

            if (previous) {
                var sx = b.x - previous.x;
                var sy = b.y - previous.y;
                var sz = b.z - previous.z;

                stalled = sx * sx + sy * sy + sz * sz < 0.0016
                    ? stalled + 1
                    : 0;

                if (stalled >= 6) {
                    finish(caster, "§eHedef takıldı. Başka bir açıdan dene.");
                    return;
                }
            }

            var speed = Math.min(0.95, Math.max(0.25, (flat - 1.2) * 0.20));
            var vx = flat > 0.1 ? dx / flat * speed : 0;
            var vz = flat > 0.1 ? dz / flat * speed : 0;
            var vy = Math.max(-0.35, Math.min(0.72, dy * 0.26 + 0.08));

            if (lift) {
                vx *= 0.12;
                vz *= 0.12;
                vy = 0.66;
            } else if (pulled.isOnGround()) {
                vy = Math.max(0.15, vy);
            }

            applyHookMotion(pulled, vx, vy, vz);
            pulled.setFallDistance(0);

            if (frame % 3 === 0) drawChain(scene, from, to, frame);

            previous = {x: b.x, y: b.y, z: b.z};
            frame++;

            if (frame < PULL_TICKS) {
                event.scheduleScript(1, pull);
            } else {
                finish(caster, "§7Zincirin çekiş süresi doldu.");
            }
        } catch (error) {
            finish(caster, "");
            caster.send("§cZincir Kancası: " + error);
        }
    }

    c.scheduleScript(1, pull);
}

function validHookPlayer(player, id, dimension) {
    return player && String(player.getUniqueId()) === id &&
        Number(player.getDimension()) === dimension &&
        player.getHp() > 0 && !player.getMount();
}

function hookPoint(player) {
    var p = player.getPosition();

    return {
        x: p.x,
        y: p.y + Math.min(1.4, Number(player.getEyeHeight()) * 0.85),
        z: p.z
    };
}

function chainBlocked(world, a, b) {
    var trace = world.rayTraceBlock(a.x, a.y, a.z, b.x, b.y, b.z);
    return !!(trace && trace.isBlock());
}

function applyHookMotion(player, x, y, z) {
    player.setMotion(x, y, z);
    player.getMinecraftPlayer().field_70133_I = true;
}

function drawChain(world, a, b, frame) {
    var link = mappet.getParticleType("endRod");
    var spark = mappet.getParticleType("crit");

    var dx = b.x - a.x;
    var dy = b.y - a.y;
    var dz = b.z - a.z;
    var length = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var segments = Math.max(4, Math.min(28, Math.ceil(length * 2)));

    for (var i = 1; i <= segments; i++) {
        var t = i / segments;
        var sag = Math.sin(t * Math.PI) * 0.13;
        var type = (i + frame) % 4 === 0 && spark ? spark : link;

        if (type) {
            world.spawnParticles(type, false,
                a.x + dx * t, a.y + dy * t - sag, a.z + dz * t,
                1, 0, 0, 0, 0, 0);
        }
    }
}