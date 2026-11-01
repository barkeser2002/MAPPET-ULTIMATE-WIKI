# Darklord.js — hideTozForViewer() (satır 3199)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function hideTozForViewer(viewer, target)
{
    if (!viewer || !target) return;
    try
    {
        if (equalsName(viewer.getName(), target.getName())) return;

        var SPacketDestroyEntities = dbJavaType("net.minecraft.network.play.server.SPacketDestroyEntities");
        if (!SPacketDestroyEntities) return;

        var ids = Java.to([dbEntityId(target)], "int[]");
        dbSendPacket(viewer, new SPacketDestroyEntities(ids));
    }
    catch (e) {}
}
```
