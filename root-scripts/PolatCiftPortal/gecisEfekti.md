# PolatCiftPortal.js — gecisEfekti() (satır 410)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// GEÇİŞ EFEKTİ (alt portala girip hasar aldığı an): darbe dalgası + dikey şimşek + üst portaldan çıkış patlaması
function gecisEfekti(world, S, altY, ustY)
{
    if (!PARTIKUL) return;

    var k;

    // Alt portal: darbe dalgası ve kıvılcımlar
    for (k = 0; k < 4; k++)
    {
        halka(world, "magicCrit", null, S.x, altY + 0.3, S.z, 0.5 + k * 0.6, 12, k * 0.4, true, 0.45);
    }

    par(world, "fireworksSpark", S.x, altY + 0.3, S.z, 50, 0.15, 0.3, 0.15, 0.35);
    par(world, "explode", S.x, altY + 0.3, S.z, 10, 0.6, 0.2, 0.6, 0.08);

    // İki portal arasında dikey şimşek
    par(world, "endRod", S.x, (ustY + altY) / 2, S.z, 70, 0.12, (ustY - altY) * 0.45, 0.12, 0.02);

    // Üst portaldan çıkış patlaması
    for (k = 0; k < 3; k++)
    {
        halka(world, "dragonbreath", null, S.x, ustY - 0.5, S.z, 0.6 + k * 0.7, 12, k * 0.5, true, 0.1);
    }

    par(world, "endRod", S.x, ustY - UST_GIRIS, S.z, 40, 0.5, 0.5, 0.5, 0.25);

    sesCal(world, "entity.generic.explode", S.x, altY, S.z, 0.5, 1.4);
    sesCal(world, "entity.endermen.teleport", S.x, ustY, S.z, 1.0, 0.7);
}
```
