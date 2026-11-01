# Darklord.js — findBloodTransitTarget() (satır 1769)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function findBloodTransitTarget(c, p, arg)
{
    var wanted = commandKey(arg || "");

    if (wanted.length > 0)
    {
        for (var i = 0; i < MEMBERS.length; i++)
        {
            var role = MEMBERS[i];
            if (commandKey(role.rp) === wanted || commandKey(role.player) === wanted || role.id === wanted)
            {
                if (!equalsName(role.player, p.getName())) return findPlayer(c, role.player);
            }
        }
    }

    var best = null;
    var bestDist = 999999.0;
    var pos = p.getPosition();

    for (var j = 0; j < MEMBERS.length; j++)
    {
        var member = MEMBERS[j];
        if (equalsName(member.player, p.getName())) continue;

        var other = findPlayer(c, member.player);
        if (!other || !sameDimensionSafe(p, other)) continue;

        var op = other.getPosition();
        var dx = op.x - pos.x;
        var dy = op.y - pos.y;
        var dz = op.z - pos.z;
        var d = dx * dx + dy * dy + dz * dz;
        if (d < bestDist)
        {
            best = other;
            bestDist = d;
        }
    }

    return best;
}
```
