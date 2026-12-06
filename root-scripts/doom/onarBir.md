# doom.js — onarBir() (satır 3097)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function onarBir(k)
{
    try
    {
        if (k.w.getBlock(k.x, k.y, k.z).isAir()) k.w.setBlock(k.st, k.x, k.y, k.z);
    }
    catch (err) {}
}
```
