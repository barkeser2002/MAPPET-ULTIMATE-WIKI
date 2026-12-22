# VoidMultitoolPolat.js — blokVarMi() (satır 103)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Verilen konumda takip edilen blok var mı?
function blokVarMi(world, x, y, z)
{
    try
    {
        var b = world.getBlock(x, y, z);

        return String(b.getBlockId()) === BLOK_ID && (BLOK_META < 0 || b.getMeta() === BLOK_META);
    }
    catch (err)
    {
        return false;
    }
}
```
