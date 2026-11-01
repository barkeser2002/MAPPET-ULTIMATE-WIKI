var RANGE = 28;
var DURATION = 100;
var INTERVAL = 2;
var STATE_KEY = "rey_jaque_mate_state";

function requirePlayer(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return null;
    }

    return player;
}

function distanceSq(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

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

function collectTargets(caster)
{
    var pos = caster.getPosition();
    var entities = caster.getWorld().getEntities(pos.x - RANGE, pos.y - RANGE, pos.z - RANGE, pos.x + RANGE, pos.y + RANGE, pos.z + RANGE);
    var targets = [];

    for (var i = 0; i < entities.size(); i++)
    {
        var entity = entities.get(i);

        if (entity == null || entity.isSame(caster) || !entity.isLivingBase())
        {
            continue;
        }

        if (Math.sqrt(distanceSq(pos, entity.getPosition())) <= RANGE)
        {
            targets.push(entity);
        }
    }

    return targets;
}

function snapshot(entity)
{
    var pos = entity.getPosition();
    var rotations = entity.getRotations();

    return {
        uuid: String(entity.getUniqueId()),
        x: pos.x,
        y: pos.y,
        z: pos.z,
        pitch: rotations.x,
        yaw: rotations.y,
        yawHead: rotations.z,
        wasPositionLocked: entity.isPositionLocked(),
        wasRotationLocked: entity.isRotationLocked()
    };
}

function freezeEntity(entity, data)
{
    try
    {
        entity.setMotion(0, 0, 0);
        entity.lockPosition(data.x, data.y, data.z);
        entity.lockRotation(data.yaw, data.pitch, data.yawHead);
    }
    catch (e)
    {}

    applyPotion(entity, ["slowness", "slow"], 12, 10);
    applyPotion(entity, ["mining_fatigue", "dig_slowdown"], 12, 10);
    applyPotion(entity, ["weakness"], 12, 4);

    if (entity.isPlayer())
    {
        entity.sendActionBar("Jaque Mate: oyun 5 saniyeligine durdu.");
    }
}

function releaseEntity(entity, data)
{
    if (entity == null || !entity.isLivingBase())
    {
        return;
    }

    try
    {
        if (!data.wasPositionLocked)
        {
            entity.unlockPosition();
        }

        if (!data.wasRotationLocked)
        {
            entity.unlockRotation();
        }
    }
    catch (e)
    {}
}

function saveState(caster, runId, ticks, frozen)
{
    mappet.set(STATE_KEY, {
        caster: String(caster.getUniqueId()),
        runId: Number(runId),
        ticks: Number(ticks),
        frozen: frozen
    });
}

function releaseState(c)
{
    var state = mappet.get(STATE_KEY);

    if (state == null)
    {
        return;
    }

    var frozen = state.frozen || {};

    for (var uuid in frozen)
    {
        if (Object.prototype.hasOwnProperty.call(frozen, uuid))
        {
            releaseEntity(c.getServer().getEntity(String(uuid)), frozen[uuid]);
        }
    }

    mappet.set(STATE_KEY, null);
}

function loop(c, runId)
{
    var state = mappet.get(STATE_KEY);

    if (state == null || Number(state.runId) !== Number(runId))
    {
        return;
    }

    var caster = c.getServer().getEntity(String(state.caster));

    if (caster == null || !caster.isPlayer())
    {
        mappet.set(STATE_KEY, null);
        return;
    }

    var frozen = state.frozen || {};
    var ticks = Number(state.ticks || 0) + INTERVAL;

    applyPotion(caster, ["speed"], 12, 2);
    applyPotion(caster, ["resistance"], 12, 1);
    applyPotion(caster, ["night_vision"], 140, 0);
    caster.sendActionBar("Jaque Mate: karar penceresi " + Math.max(0, Math.ceil((DURATION - ticks) / 20)) + "s");

    for (var uuid in frozen)
    {
        if (!Object.prototype.hasOwnProperty.call(frozen, uuid))
        {
            continue;
        }

        var entity = c.getServer().getEntity(String(uuid));

        if (entity != null && entity.isLivingBase())
        {
            freezeEntity(entity, frozen[uuid]);
        }
    }

    if (ticks >= DURATION)
    {
        for (var releaseUuid in frozen)
        {
            if (!Object.prototype.hasOwnProperty.call(frozen, releaseUuid))
            {
                continue;
            }

            releaseEntity(c.getServer().getEntity(String(releaseUuid)), frozen[releaseUuid]);
        }

        caster.send("Jaque Mate, se acabo el juego.");
        mappet.set(STATE_KEY, null);
        return;
    }

    saveState(caster, runId, ticks, frozen);
    c.scheduleScript(INTERVAL, function (context)
    {
        loop(context, runId);
    });
}

function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    releaseState(c);

    var targets = collectTargets(player);
    var frozen = {};

    for (var i = 0; i < targets.length; i++)
    {
        var data = snapshot(targets[i]);

        frozen[data.uuid] = data;
        freezeEntity(targets[i], data);
    }

    if (targets.length === 0)
    {
        player.send("Jaque Mate: cevrede dondurulacak hedef yok.");
        return;
    }

    var runId = new Date().getTime();

    saveState(player, runId, 0, frozen);
    player.send("Jaque Mate aktif: " + targets.length + " hedef 5 saniyeligine hesaplandi.");
    loop(c, runId);
}

function stop(c)
{
    var player = requirePlayer(c);

    releaseState(c);

    if (player != null)
    {
        player.send("Jaque Mate durduruldu.");
    }
}