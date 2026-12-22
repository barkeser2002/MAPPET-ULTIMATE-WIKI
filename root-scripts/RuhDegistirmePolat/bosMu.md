# RuhDegistirmePolat.js — bosMu() (satır 149)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu noktada ayak ve kafa bloğu boş mu?
function bosMu(world, x, y, z)
{
    try
    {
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);

        return world.getBlock(bx, by, bz).isAir() && world.getBlock(bx, by + 1, bz).isAir();
    }
    catch (err)
    {
        return false;
    }
}
```
