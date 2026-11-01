# Ae.js — restoreTargetForViewer() (satır 528)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](restoreTargetForViewer-2.md)

```javascript
function restoreTargetForViewer(viewer, target)
{
    if (!viewer || !target) return;

    try
    {
        if (String(viewer.getUniqueId()) === String(target.getUniqueId())) return;
        if (viewer.getDimension && target.getDimension && viewer.getDimension() !== target.getDimension()) return;

        var SPacketSpawnPlayer = vanishJavaType("net.minecraft.network.play.server.SPacketSpawnPlayer");
        var SPacketEntityMetadata = vanishJavaType("net.minecraft.network.play.server.SPacketEntityMetadata");
        var SPacketEntityEquipment = vanishJavaType("net.minecraft.network.play.server.SPacketEntityEquipment");
        var SPacketEntityVelocity = vanishJavaType("net.minecraft.network.play.server.SPacketEntityVelocity");
        var EntityEquipmentSlot = vanishJavaType("net.minecraft.inventory.EntityEquipmentSlot");
        if (!SPacketSpawnPlayer) return;

        try
        {
            var world = vanishWorldServer(target);
            var tracker = vanishCallAny(world, ["getEntityTracker", "func_73039_n"], []);
            var map = vanishFieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);
            var entry = vanishCallAny(map, ["lookup", "func_76041_a"], [vanishEntityId(target)]);
            if (entry != null)
            {
                var mcViewer = vanishMcPlayer(viewer);
                vanishCallAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcViewer]);
                vanishCallAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcViewer]);
            }
        }
        catch (e1) {}

        var mcTarget = vanishMcPlayer(target);
        var entityId = vanishEntityId(target);
```
