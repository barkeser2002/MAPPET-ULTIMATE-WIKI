# Darklord.js — restoreTozForViewer() (satır 3215)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](restoreTozForViewer-2.md)

```javascript
function restoreTozForViewer(viewer, target)
{
    if (!viewer || !target) return;

    try
    {
        if (equalsName(viewer.getName(), target.getName())) return;

        var SPacketSpawnPlayer = dbJavaType("net.minecraft.network.play.server.SPacketSpawnPlayer");
        var SPacketPlayerListItem = dbJavaType("net.minecraft.network.play.server.SPacketPlayerListItem");
        var PlayerListAction = dbJavaType("net.minecraft.network.play.server.SPacketPlayerListItem$Action");
        var SPacketEntityMetadata = dbJavaType("net.minecraft.network.play.server.SPacketEntityMetadata");
        var SPacketEntityEquipment = dbJavaType("net.minecraft.network.play.server.SPacketEntityEquipment");
        var SPacketEntityVelocity = dbJavaType("net.minecraft.network.play.server.SPacketEntityVelocity");
        var EntityEquipmentSlot = dbJavaType("net.minecraft.inventory.EntityEquipmentSlot");
        if (!SPacketSpawnPlayer) return;

        try
        {
            var world = dbWorldServer(target);
            var tracker = dbCallAny(world, ["getEntityTracker", "func_73039_n"], []);
            var map = dbFieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);
            var entry = dbCallAny(map, ["lookup", "func_76041_a"], [dbEntityId(target)]);
            if (entry != null)
            {
                dbCallAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcPlayerOf(viewer)]);
                dbCallAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcPlayerOf(viewer)]);
            }
        }
        catch (e1) {}

        var mcTarget = mcPlayerOf(target);
        var entityId = dbEntityId(target);

        try
```
