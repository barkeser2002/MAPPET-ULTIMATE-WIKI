# Darklord.js — domainApplyAir() (satır 2501)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function domainApplyAir(world, domain, item, saveOriginal)
{
    var block = null;
    try { block = world.getBlock(item.x, item.y, item.z); } catch (e1) {}
    if (!block || isAirBlock(block)) return false;
    if (saveOriginal) saveBloodBlockSnapshot(world, domain, item.x, item.y, item.z, block);

    return setBlockStateSafe(world, item.x, item.y, item.z, "minecraft:air", 0);
}
```
