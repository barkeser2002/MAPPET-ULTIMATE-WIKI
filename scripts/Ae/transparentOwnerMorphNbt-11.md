# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 11/38 · [önceki](transparentOwnerMorphNbt-10.md) · [sonraki](transparentOwnerMorphNbt-12.md)

```javascript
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
```
