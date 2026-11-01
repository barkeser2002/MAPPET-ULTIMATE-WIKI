# MercanElArosWorldFade.js — hideTargetForViewer() (satır 189)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function hideTargetForViewer(viewer, target)
{
    if (viewer.getUniqueId() === target.getUniqueId())
    {
        return;
    }

    var ids = Java.to([getNumericEntityId(target)], "int[]");
    sendPacket(viewer, new SPacketDestroyEntities(ids));
}
```
