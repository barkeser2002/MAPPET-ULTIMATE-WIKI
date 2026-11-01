# MercanElArosWorldFade.js — stop() (satır 544)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c)
{
    var state = mappet.get(STATE_KEY);

    if (state != null)
    {
        var pairs = state.hiddenPairs || {};

        for (var key in pairs)
        {
            var pair = parsePairKey(key);
            var viewer = c.getServer().getEntity(pair.viewer);
            var target = c.getServer().getEntity(pair.target);

            if (viewer != null && target != null && viewer.isPlayer() && target.isPlayer())
            {
                try
                {
                    restoreTargetForViewer(viewer, target);
                }
                catch (e)
                {}
            }
        }

        var affected = state.affected || {};

        for (var uuid in affected)
        {
            var player = c.getServer().getEntity(String(uuid));

            if (player != null && player.isPlayer())
            {
                sendFog(player, false);
                clearGreyFallback(player);
                setChatBlocked(c, player, false);
            }
        }
    }

    mappet.set(STATE_KEY, null);

    var subject = c.getSubject();

    if (subject != null && subject.isPlayer())
    {
        subject.send("Grey zone kapatildi.");
    }
}
```
