# Ae.js — hideTargetForViewer() (satır 512)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function hideTargetForViewer(viewer, target)
{
    if (!viewer || !target) return;
    try
    {
        if (String(viewer.getUniqueId()) === String(target.getUniqueId())) return;

        var SPacketDestroyEntities = vanishJavaType("net.minecraft.network.play.server.SPacketDestroyEntities");
        if (!SPacketDestroyEntities) return;

        var ids = Java.to([vanishEntityId(target)], "int[]");
        vanishSendPacket(viewer, new SPacketDestroyEntities(ids));
    }
    catch (e) {}
}
```
