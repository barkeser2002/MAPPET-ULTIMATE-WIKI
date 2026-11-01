# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 18/38 · [önceki](transparentOwnerMorphNbt-17.md) · [sonraki](transparentOwnerMorphNbt-19.md)

```javascript
    keepInside(target, state);
}

function isNearCallRange(player, state)
{
    if (!player || !state) return false;

    try
    {
        if (player.getDimension && player.getDimension() !== state.dimension) return false;
    }
    catch (e1) {}

    try
    {
        var pos = player.getPosition();
        return horizontalDistance(pos, state) <= state.radius + CALL_RANGE
            && Math.abs(pos.y - state.centerY) <= 12.0;
    }
    catch (e2) {}

    return false;
}

function collectCallablePlayers(c, state)
{
    var names = [];
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < listSize(players); i++)
    {
        var p = listGet(players, i);
        if (!p || !p.isPlayer || !p.isPlayer() || !p.getName) continue;

        var name = p.getName();
        if (name === OWNER || name === state.targetName) continue;
        if (isSpectator(p)) continue;
        if (!isNearCallRange(p, state)) continue;

        names.push(name);
    }

    try { names.sort(); } catch (e) {}
    return names;
}

function placeOnSide(c, player, state, side, owner, target)
{
    if (!player) return;

    var anchor = side === "ally" ? owner : target;
    if (!anchor) anchor = owner;

    try
    {
        if (player.getDimension && player.getDimension() !== state.dimension)
        {
            forceIntoDomain(c, player, state, anchor);
        }
    }
    catch (e1) {}

    try
    {
        var ap = anchor.getPosition();
        var dx = ap.x - state.centerX;
        var dz = ap.z - state.centerZ;
        var len = Math.sqrt(dx * dx + dz * dz);

        if (len < 0.01)
        {
            dx = 1.0;
            dz = 0.0;
```
