# Darklord.js — domainApplyBlock() (satır 2492)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function domainApplyBlock(world, domain, item, saveOriginal)
{
    var block = null;
    try { block = world.getBlock(item.x, item.y, item.z); } catch (e1) {}
    if (saveOriginal && block) saveBloodBlockSnapshot(world, domain, item.x, item.y, item.z, block);

    return setBlockStateSafe(world, item.x, item.y, item.z, DOMAIN_BLOCK, DOMAIN_BLOCK_META);
}
```
