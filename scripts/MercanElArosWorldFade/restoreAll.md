# MercanElArosWorldFade.js — restoreAll() (satır 594)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreAll(c)
{
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < players.size(); i++)
    {
        var viewer = players.get(i);

        sendFog(viewer, false);
        clearGreyFallback(viewer);

        for (var j = 0; j < players.size(); j++)
        {
            var target = players.get(j);

            if (viewer.getUniqueId() !== target.getUniqueId())
            {
                try
                {
                    restoreTargetForViewer(viewer, target);
                }
                catch (e)
                {}
            }
        }
    }

    mappet.set(STATE_KEY, null);

    var subject = c.getSubject();

    if (subject != null && subject.isPlayer())
    {
        subject.send("Grey zone tam onarim calisti.");
    }
}
```
