# MercanElArosWorldFade.js — sendSpawnFallback() (satır 254)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendSpawnFallback(viewer, target)
{
    var mcTarget = getMinecraftPlayer(target);
    var entityId = getNumericEntityId(target);

    sendPacket(viewer, new SPacketSpawnPlayer(mcTarget));

    try
    {
        sendPacket(viewer, new SPacketEntityMetadata(entityId, callAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true));
    }
    catch (e)
    {}

    try
    {
        sendPacket(viewer, new SPacketEntityVelocity(mcTarget));
    }
    catch (e)
    {}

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
    catch (e)
    {}
}
```
