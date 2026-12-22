# zamantasi.js — applyItem() (satır 381)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyItem(ex, b, it)
{
    var w = ex.getWorld();
    var cur = w.getBlock(it.x, it.y, it.z);

    if (!it.force)
    {
        if (it.onlyAir && !cur.isAir()) return;
        if (!it.onlyAir && cur.isAir()) return;
    }

    var key = itemKey(it);

    ex.executeCommand("setblock " + it.x + " " + it.y + " " + it.z + " " + it.bid + " " + it.mid);
    it.done = true;

    if (b.pair)
    {
        var prev = changed[key];

        changed[key] = { batch: b.pair, orig: prev ? prev.orig : it.orig, id: it.bid };
    }

    if (it.x % FX_EVERY === 0 || it.z % FX_EVERY === 0) pc(ex, it.x + 0.5, it.y + 1.1, it.z + 0.5, C_GREEN);
}
```
