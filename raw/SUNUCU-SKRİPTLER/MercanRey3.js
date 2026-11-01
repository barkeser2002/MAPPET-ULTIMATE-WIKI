var RADIUS = 5.5;
var DURATION = 600;
var INTERVAL = 5;
var KEY_PREFIX = "rey_insignia_caballero_";

function requirePlayer(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return null;
    }

    return player;
}

function keyFor(playerOrUuid)
{
    return KEY_PREFIX + String(playerOrUuid);
}

function distanceSqPos(a, x, y, z)
{
    var dx = a.x - x;
    var dy = a.y - y;
    var dz = a.z - z;

    return dx * dx + dy * dy + dz * dz;
}

function applyPotion(entity, ids, duration, amplifier)
{
    if (entity == null || !entity.isLivingBase())
    {
        return;
    }

    for (var i = 0; i < ids.length; i++)
    {
        var potion = mappet.getPotion(ids[i]);

        if (potion != null)
        {
            entity.applyPotion(potion, duration, amplifier, false);
            return;
        }
    }
}

function getMarkPosition(player)
{
    var result = player.rayTraceBlock(24);

    if (result != null && result.isBlock())
    {
        var hit = result.getHitPosition();

        if (hit != null)
        {
            return {
                x: hit.x,
                y: hit.y + 0.05,
                z: hit.z
            };
        }

        var block = result.getBlock();

        return {
            x: block.x + 0.5,
            y: block.y + 1.05,
            z: block.z + 0.5
        };
    }

    var pos = player.getPosition();

    return {
        x: pos.x,
        y: pos.y,
        z: pos.z
    };
}

function slowInside(entity)
{
    applyPotion(entity, ["slowness", "slow"], 30, 3);
    applyPotion(entity, ["blindness"], 30, 0);
    applyPotion(entity, ["mining_fatigue", "dig_slowdown"], 30, 2);
    applyPotion(entity, ["weakness"], 30, 1);

    try
    {
        var motion = entity.getMotion();

        entity.setMotion(motion.x * 0.2, motion.y * 0.6, motion.z * 0.2);
    }
    catch (e)
    {}
}

function punishLeaving(entity, casterName)
{
    applyPotion(entity, ["nausea", "confusion"], 90, 0);
    applyPotion(entity, ["blindness"], 45, 0);

    try
    {
        var yaw = Number(entity.getYaw()) + 100 + Math.floor(mappet.random(80));

        entity.setRotations(entity.getPitch(), yaw, yaw);
    }
    catch (e)
    {}

    try
    {
        entity.damage(4.0);
    }
    catch (e)
    {}

    if (entity.isPlayer())
    {
        entity.sendActionBar("Insignia de Caballero: isaretten kopunca yon algin kirildi.");
    }
}

function findAffected(world, state)
{
    var entities = world.getEntities(state.x - RADIUS, state.y - RADIUS, state.z - RADIUS, state.x + RADIUS, state.y + RADIUS, state.z + RADIUS);
    var affected = {};

    for (var i = 0; i < entities.size(); i++)
    {
        var entity = entities.get(i);

        if (entity == null || !entity.isLivingBase() || String(entity.getUniqueId()) === String(state.caster))
        {
            continue;
        }

        if (entity.getDimension() !== Number(state.dimension))
        {
            continue;
        }

        var pos = entity.getPosition();

        if (distanceSqPos(pos, state.x, state.y, state.z) <= RADIUS * RADIUS)
        {
            affected[String(entity.getUniqueId())] = true;
            slowInside(entity);

            if (entity.isPlayer())
            {
                entity.sendActionBar("Insignia de Caballero: reflekslerin agirlasiyor.");
            }
        }
    }

    return affected;
}

function loop(c, key, runId)
{
    var state = mappet.get(key);

    if (state == null || Number(state.runId) !== Number(runId))
    {
        return;
    }

    var caster = c.getServer().getEntity(String(state.caster));

    if (caster == null || !caster.isPlayer())
    {
        mappet.set(key, null);
        return;
    }

    var world = c.getServer().getWorld(Number(state.dimension));
    var current = findAffected(world, state);
    var previous = state.affected || {};

    for (var uuid in previous)
    {
        if (!Object.prototype.hasOwnProperty.call(previous, uuid))
        {
            continue;
        }

        if (current[uuid])
        {
            continue;
        }

        var oldEntity = c.getServer().getEntity(String(uuid));

        if (oldEntity != null && oldEntity.isLivingBase())
        {
            punishLeaving(oldEntity, caster.getName());
        }
    }

    state.affected = current;
    state.age = Number(state.age || 0) + INTERVAL;

    if (state.age >= DURATION)
    {
        caster.send("Insignia de Caballero soldu.");
        mappet.set(key, null);
        return;
    }

    mappet.set(key, state);
    c.scheduleScript(INTERVAL, function (context)
    {
        loop(context, key, runId);
    });
}

function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    var pos = getMarkPosition(player);
    var key = keyFor(player.getUniqueId());
    var runId = new Date().getTime();
    var state = {
        caster: String(player.getUniqueId()),
        dimension: player.getDimension(),
        x: pos.x,
        y: pos.y,
        z: pos.z,
        runId: runId,
        age: 0,
        affected: {}
    };

    mappet.set(key, state);
    player.send("Insignia de Caballero birakildi: " + Math.round(pos.x) + ", " + Math.round(pos.y) + ", " + Math.round(pos.z));
    loop(c, key, runId);
}

function stop(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    mappet.set(keyFor(player.getUniqueId()), null);
    player.send("Insignia de Caballero kaldirildi.");
}