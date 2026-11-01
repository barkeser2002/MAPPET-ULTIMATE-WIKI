# Darklord.js — restoreTozForViewer() (satır 3215)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](restoreTozForViewer.md)

```javascript
        {
            if (SPacketPlayerListItem && PlayerListAction)
            {
                try
                {
                    var mpArray = Java.to([mcTarget], "net.minecraft.entity.player.EntityPlayerMP[]");
                    dbSendPacket(viewer, new SPacketPlayerListItem(PlayerListAction.ADD_PLAYER, mpArray));
                }
                catch (pl1)
                {
                    dbSendPacket(viewer, new SPacketPlayerListItem(PlayerListAction.ADD_PLAYER, mcTarget));
                }
            }
        }
        catch (pl2) {}

        dbSendPacket(viewer, new SPacketSpawnPlayer(mcTarget));

        try
        {
            if (SPacketEntityMetadata) dbSendPacket(viewer, new SPacketEntityMetadata(entityId, dbCallAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true));
        }
        catch (e2) {}

        try
        {
            if (SPacketEntityVelocity) dbSendPacket(viewer, new SPacketEntityVelocity(mcTarget));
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
                    var stack = dbCallAny(mcTarget, ["getItemStackFromSlot", "func_184582_a"], [slot]);
                    dbSendPacket(viewer, new SPacketEntityEquipment(entityId, slot, stack));
                }
            }
        }
        catch (e4) {}
    }
    catch (e5) {}
}
```
