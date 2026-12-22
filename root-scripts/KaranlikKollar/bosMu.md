# KaranlikKollar.js — bosMu() (satır 642)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  SAVURMA (hedef bakış yönünde SAVURMA_MESAFE blok, SAVURMA_TICK tickte)
// ---------------------------------------------------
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
