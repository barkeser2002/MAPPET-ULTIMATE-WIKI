# mahouasa.js — blokHavaMi() (satır 108)

[← mahouasa.js](index.md) · [← Master](../../wiki.md)

```javascript
// world objesinde hangi "hava mi" fonksiyonu varsa onu dener.
function blokHavaMi(world, x, y, z)
{
    try { return world.isAirBlock(x, y, z); } catch (e1) {}
    try { return world.getBlock(x, y, z).isAir(); } catch (e2) {}
    try { return world.getBlockId(x, y, z) === 0; } catch (e3) {}

    return null;
}
```
