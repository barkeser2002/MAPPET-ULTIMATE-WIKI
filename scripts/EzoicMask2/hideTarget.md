# EzoicMask2.js — hideTarget() (satır 78)

[← EzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function hideTarget(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId()) return;
    var ids = Java.to([getEntityId(target)], "int[]");
    sendPacket(viewer, new SPacketDestroyEntities(ids));
}
```
