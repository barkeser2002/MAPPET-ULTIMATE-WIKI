# zamantasi.js — revertItem() (satır 407)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function revertItem(ex, b, it)
{
    if (!it.done) return;

    var key = itemKey(it);
    var ch = changed[key];

    if (!ch || ch.batch !== b) return;

    var w = ex.getWorld();
    var curId = normId(w.getBlock(it.x, it.y, it.z).getBlockId());

    if (ch.orig.id === "minecraft:air")
    {
        if (curId === ch.id) ex.executeCommand("setblock " + it.x + " " + it.y + " " + it.z + " minecraft:air");
    }
    else
    {
        ex.executeCommand("setblock " + it.x + " " + it.y + " " + it.z + " " + ch.orig.id + " " + ch.orig.meta);
    }

    delete changed[key];

    if (it.x % FX_EVERY === 0 || it.z % FX_EVERY === 0) pc(ex, it.x + 0.5, it.y + 1.1, it.z + 0.5, C_GOLD);
}
```
