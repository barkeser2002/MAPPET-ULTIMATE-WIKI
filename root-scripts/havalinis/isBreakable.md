# havalinis.js — isBreakable() (satır 40)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

```javascript
function isBreakable(world, x, y, z) {
    var b = world.getBlock(x, y, z);
    if (b === null || b.isAir()) return null;
    var id = String(b.getBlockId());
    if (CFG.UNBREAKABLE.indexOf(id) >= 0) return null;
    if (id.indexOf("water") >= 0 || id.indexOf("lava") >= 0) return null;
    try { if (world.hasTileEntity(x, y, z)) return null; } catch (e) {} // sandik vb. dokunma
    return b;
}
```
