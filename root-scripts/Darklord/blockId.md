# Darklord.js — blockId() (satır 3351)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function blockId(block)
{
    try { return String(block.getBlockId()); } catch (e1) {}
    try { return String(block.getBlock().getRegistryName()); } catch (e2) {}
    return "";
}
```
