# MercanElArosWorldFade.js — getTrackerEntry() (satır 214)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function getTrackerEntry(target)
{
    var mcTarget = getMinecraftPlayer(target);
    var world = getWorldServer(target);
    var tracker = callAny(world, ["getEntityTracker", "func_73039_n"], []);
    var map = fieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);

    return callAny(map, ["lookup", "func_76041_a"], [getNumericEntityId(target)]);
}
```
