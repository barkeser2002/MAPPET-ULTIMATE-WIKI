# Grim.js — hideTarget() (satır 563)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function hideTarget(viewer, target) {
    if (!viewer || !target || viewer.isSame(target)) return;
    try {
        var ids = Java.to([getEntityId(target)], "int[]");
        sendPacket(viewer, new SPacketDestroyEntities(ids));
    } catch (e) {}
}
```
