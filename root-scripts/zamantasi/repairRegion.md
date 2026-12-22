# zamantasi.js — repairRegion() (satır 1133)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function repairRegion(s, st)
{
    var snap = st.snap;

    if (!snap) return 0;

    var w = s.getWorld();
    var items = [];

    for (var i = 0; i < snap.cells.length && items.length < MAX_USE_BLOCKS; i++)
    {
        var cell = snap.cells[i];
        var cur = w.getBlock(cell.x, cell.y, cell.z);
        var curAir = cur.isAir();
        var curId = normId(cur.getBlockId());

        if (!curAir && isProtected(curId)) continue;

        var d = Math.sqrt((cell.x - snap.cx) * (cell.x - snap.cx) + (cell.y - snap.cy) * (cell.y - snap.cy) + (cell.z - snap.cz) * (cell.z - snap.cz));

        if (cell.air)
        {
            if (!curAir) items.push({ x: cell.x, y: cell.y, z: cell.z, d: d, bid: "minecraft:air", mid: 0, force: true, orig: null });
        }
        else if (curAir || curId !== cell.id || cur.getMeta() !== cell.meta)
        {
            items.push({ x: cell.x, y: cell.y, z: cell.z, d: d, bid: cell.id, mid: cell.meta, force: true, orig: null });
        }
    }

    return enqueue(s.getName(), items, 0, true);
}
```
