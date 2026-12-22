# PolatCiftPortal.js — yakalaPatlama() (satır 292)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// YAKALANMA ANI (oyuncunun YAKALANDIĞI ilk konumda, ışınlanmadan hemen önce):
// kafes gibi içe çöken halkalar + girdap + patlama
function yakalaPatlama(world, x, y, z)
{
    if (!PARTIKUL) return;

    // Zeminden yukarı doğru sıkışan halkalar ("kafes")
    for (var k = 0; k < 7; k++)
    {
        halka(world, "endRod", null, x, y + 0.1 + k * 0.4, z, 3.0 - k * 0.2, 14, k * 0.45, true, -0.09);
        halka(world, null, (k % 2 === 0) ? MOR : CYAN, x, y + 0.1 + k * 0.4, z, 2.4 - k * 0.15, 10, k * 0.3, false, 0);
    }

    // Portal girdabı + parlama
    par(world, "portal", x, y + 1.0, z, 90, 0.5, 1.2, 0.5, 0.9);
    par(world, "dragonbreath", x, y + 0.2, z, 40, 1.0, 0.05, 1.0, 0.03);
    par(world, "fireworksSpark", x, y + 1.0, z, 50, 0.15, 0.3, 0.15, 0.4);
    par(world, "witchMagic", x, y + 1.0, z, 40, 0.5, 0.8, 0.5, 0.2);

    sesCal(world, "block.portal.trigger", x, y, z, 1.0, 1.3);
    sesCal(world, "entity.endermen.teleport", x, y, z, 1.0, 0.7);
}
```
