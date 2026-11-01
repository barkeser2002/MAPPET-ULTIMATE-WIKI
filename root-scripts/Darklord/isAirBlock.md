# Darklord.js — isAirBlock() (satır 3358)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function isAirBlock(block)
{
    try { if (block.isAir && block.isAir()) return true; } catch (e1) {}
    var id = blockId(block);
    return id === "" || id === "minecraft:air" || id === "air";
}
```
