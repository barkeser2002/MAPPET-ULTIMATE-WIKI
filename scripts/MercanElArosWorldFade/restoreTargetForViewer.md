# MercanElArosWorldFade.js — restoreTargetForViewer() (satır 224)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreTargetForViewer(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId())
    {
        return;
    }

    if (viewer.getDimension() !== target.getDimension())
    {
        return;
    }

    try
    {
        var entry = getTrackerEntry(target);

        if (entry != null)
        {
            var mcViewer = getMinecraftPlayer(viewer);

            callAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcViewer]);
            callAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcViewer]);
        }
    }
    catch (e)
    {}

    sendSpawnFallback(viewer, target);
}
```
