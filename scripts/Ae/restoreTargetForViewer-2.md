# Ae.js — restoreTargetForViewer() (satır 528)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](restoreTargetForViewer.md)

```javascript
        vanishSendPacket(viewer, new SPacketSpawnPlayer(mcTarget));

        try
        {
            if (SPacketEntityMetadata) vanishSendPacket(viewer, new SPacketEntityMetadata(entityId, vanishCallAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true));
        }
        catch (e2) {}

        try
        {
            if (SPacketEntityVelocity) vanishSendPacket(viewer, new SPacketEntityVelocity(mcTarget));
        }
        catch (e3) {}

        try
        {
            if (SPacketEntityEquipment && EntityEquipmentSlot)
            {
                var slots = EntityEquipmentSlot.values();
                for (var i = 0; i < slots.length; i++)
                {
                    var slot = slots[i];
                    var stack = vanishCallAny(mcTarget, ["getItemStackFromSlot", "func_184582_a"], [slot]);
                    vanishSendPacket(viewer, new SPacketEntityEquipment(entityId, slot, stack));
                }
            }
        }
        catch (e4) {}
    }
    catch (e5) {}
}
```
