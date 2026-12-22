# VoidMultitoolPolat.js — blokKoy() (satır 80)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function blokKoy(world, id, meta, x, y, z)
{
    try
    {
        var durum = mappet.createBlockState(id, meta < 0 ? 0 : meta);

        world.setBlock(durum, x, y, z);

        // Blogun icindeki morph (tile entity verisi)
        try { world.setTileEntity(x, y, z, durum, mappet.createCompound(BLOK_TILE_NBT)); }
        catch (err2) { hataYaz("blokKoy (setTileEntity)", err2); }

        return true;
    }
    catch (err)
    {
        hataYaz("blokKoy", err);

        return false;
    }
}
```
