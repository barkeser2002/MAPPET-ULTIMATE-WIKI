# UnEzoicMask2.js — restoreTarget() (satır 62)

[← UnEzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreTarget(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId()) return;
    if (viewer.getDimension() !== target.getDimension()) return;

    try
    {
        var mcPlayer = getMcPlayer(target);
        var world = fieldAny(mcPlayer, ["world", "field_70170_p"]);
        var tracker = callAny(world, ["getEntityTracker", "func_73039_n"], []);
        var map = fieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);
        var entry = callAny(map, ["lookup", "func_76041_a"], [getEntityId(target)]);
        if (entry != null)
        {
            var mcViewer = getMcPlayer(viewer);
            callAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcViewer]);
            callAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcViewer]);
        }
    }
    catch(e) {}

    var mcTarget = getMcPlayer(target);
    var entityId = getEntityId(target);
    sendPacket(viewer, new SPacketSpawnPlayer(mcTarget));
    try { sendPacket(viewer, new SPacketEntityMetadata(entityId, callAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true)); } catch(e) {}
    try { sendPacket(viewer, new SPacketEntityVelocity(mcTarget)); } catch(e) {}
    try
    {
        var slots = EntityEquipmentSlot.values();
        for (var i = 0; i < slots.length; i++)
        {
            var slot = slots[i];
            var stack = callAny(mcTarget, ["getItemStackFromSlot", "func_184582_a"], [slot]);
            sendPacket(viewer, new SPacketEntityEquipment(entityId, slot, stack));
        }
    }
    catch(e) {}
}
```
