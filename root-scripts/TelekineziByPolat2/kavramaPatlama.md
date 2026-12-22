# TelekineziByPolat2.js — kavramaPatlama() (satır 156)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kavrama ani: iki renkli kucuk patlama
function kavramaPatlama(world, renkler, x, y, z)
{
    if (!PARTIKUL) return;

    for (var i = 0; i < 20; i++)
    {
        toz(world, renkler[i % 2], x + (Math.random() * 2 - 1) * 0.6, y + (Math.random() * 2 - 1) * 0.8, z + (Math.random() * 2 - 1) * 0.6);
    }

    sesCal(world, "entity.endermen.teleport", x, y, z, 1.0, 0.6);
    sesCal(world, "block.portal.trigger", x, y, z, 0.6, 1.6);
}
```
