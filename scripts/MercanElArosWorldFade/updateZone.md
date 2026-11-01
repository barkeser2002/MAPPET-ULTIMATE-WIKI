# MercanElArosWorldFade.js — updateZone() (satır 364)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](updateZone-2.md)

```javascript
function updateZone(c)
{
    var state = mappet.get(STATE_KEY);

    if (state == null || !state.enabled)
    {
        return;
    }

    var center = c.getServer().getEntity(String(state.center));

    if (center == null || !center.isPlayer())
    {
        stop(c);
        return;
    }

    var affected = getAffectedPlayers(c, center);
    var currentAffected = {};
    var currentPairs = {};
    var previousAffected = state.affected || {};

    for (var i = 0; i < affected.length; i++)
    {
        var player = affected[i];
        var uuid = player.getUniqueId();

        currentAffected[uuid] = true;
        sendFog(player, true);
        applyGreyFallback(player);
        mutePlayerSounds(player);

        if (!hasOwn(previousAffected, uuid))
        {
            setChatBlocked(c, player, true);
        }
    }

    for (var oldUuid in previousAffected)
    {
        if (!hasOwn(currentAffected, oldUuid))
        {
            var oldPlayer = c.getServer().getEntity(String(oldUuid));

            if (oldPlayer != null && oldPlayer.isPlayer())
            {
                sendFog(oldPlayer, false);
                clearGreyFallback(oldPlayer);
                setChatBlocked(c, oldPlayer, false);
            }
        }
    }

    for (var viewerIndex = 0; viewerIndex < affected.length; viewerIndex++)
    {
        var viewer = affected[viewerIndex];

        for (var targetIndex = 0; targetIndex < affected.length; targetIndex++)
        {
            var target = affected[targetIndex];

            if (viewer.getUniqueId() === target.getUniqueId())
            {
                continue;
            }
```
