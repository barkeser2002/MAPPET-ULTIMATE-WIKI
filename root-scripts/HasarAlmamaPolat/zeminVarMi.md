# HasarAlmamaPolat.js — zeminVarMi() (satır 350)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ayağının altında zemin var mı? (boşluğa kaçmasın)
function zeminVarMi(world, x, y, z)
{
    try
    {
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);

        return !world.getBlock(bx, by - 1, bz).isAir() || !world.getBlock(bx, by - 2, bz).isAir();
    }
    catch (err)
    {
        return false;
    }
}
```
