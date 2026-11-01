function calculateLookRotation(from, to)
{
    var dx = to.x - from.x;
    var dy = to.y - from.y;
    var dz = to.z - from.z;
    var flat = Math.sqrt(dx * dx + dz * dz);

    return {
        yaw: Math.atan2(-dx, dz) * 180 / Math.PI,
        pitch: -Math.atan2(dy, flat) * 180 / Math.PI
    };
}

function main(c)
{
    var source = c.getSubject();

    if (!source)
    {
        return;
    }

    var result = source.rayTrace(32);

    if (!result || !result.isEntity())
    {
        return;
    }

    var target = result.getEntity();

    if (!target || !target.isPlayer())
    {
        return;
    }

    if (target.isSame(source))
    {
        return;
    }

    var sourcePos = source.getPosition();
    var targetPos = target.getPosition();

    var sourceEyes = {
        x: sourcePos.x,
        y: sourcePos.y + source.getEyeHeight(),
        z: sourcePos.z
    };

    var targetEyes = {
        x: targetPos.x,
        y: targetPos.y + target.getEyeHeight(),
        z: targetPos.z
    };

    var look = calculateLookRotation(targetEyes, sourceEyes);

    // sadece kafayı aşağı eğ
    look.pitch = look.pitch + 35;

    target.setRotations(look.pitch, look.yaw, 0);
    target.lockRotation(look.yaw, look.pitch, 0);
    target.lockPosition(targetPos.x, targetPos.y, targetPos.z);
}