# TelekineziByPolat.js — kavramaPatlama() (satır 227)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kavrama ani: ic ice 3 kure kabugu + zemin halkasi (sadece kirmizi tonlari); devami hedefEfekti'nin ilk adimlarinda
function kavramaPatlama(world, x, y, z)
{
    if (!PARTIKUL) return;

    kure(world, x, y, z, 0.45, adet(14), PARLAK);
    kure(world, x, y, z, 0.95, adet(26), KIRMIZI);
    kure(world, x, y, z, 1.5, adet(38), KOYU_KIRMIZI);
    kure(world, x, y, z, 1.1, adet(20), PEMBE);
    if (BEYAZ_KIVILCIM) par(world, 'endRod', x, y, z, adet(25), 0.3, 0.3, 0.3, 0.25);

    for (var q = 0; q < TURLER.length; q++) par(world, TURLER[q], x, y, z, 12, 0.5, 0.5, 0.5, 0.08);

    sesCal(world, "entity.endermen.teleport", x, y, z, 1.0, 0.6);
    sesCal(world, "block.portal.trigger", x, y, z, 0.6, 1.6);
}
```
