# TelekineziByPolat.js — birakmaEfekti() (satır 244)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Birakma ani: disa dogru yayilan 3 kabuk (patlama bulutu) + zemin dalgasi
function birakmaEfekti(hedef)
{
    if (!PARTIKUL) return;

    try
    {
        var world = hedef.getWorld();
        var pos = hedef.getPosition();
        var cy = pos.y + 1.0;

        kure(world, pos.x, cy, pos.z, 0.5, adet(12), PARLAK);
        kure(world, pos.x, cy, pos.z, 1.1, adet(24), KIRMIZI);
        kure(world, pos.x, cy, pos.z, 1.8, adet(36), KOYU_KIRMIZI);
        if (BEYAZ_KIVILCIM) par(world, 'endRod', pos.x, cy, pos.z, adet(30), 0.3, 0.3, 0.3, 0.3);

        for (var q = 0; q < TURLER.length; q++) par(world, TURLER[q], pos.x, cy, pos.z, 12, 0.6, 0.6, 0.6, 0.1);

        sesCal(world, "entity.firework.twinkle", pos.x, pos.y, pos.z, 0.8, 1.2);
    }
    catch (err)
    {
    }
}
```
