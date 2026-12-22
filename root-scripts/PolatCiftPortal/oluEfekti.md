# PolatCiftPortal.js — oluEfekti() (satır 441)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// ÖLÜM EFEKTİ: oyuncu alt portala girip ölürse
function oluEfekti(world, S, altY)
{
    if (!PARTIKUL) return;

    par(world, "largeexplode", S.x, altY + 0.5, S.z, 3, 0.8, 0.3, 0.8, 0.0);
    par(world, "fireworksSpark", S.x, altY + 0.5, S.z, 100, 0.3, 0.6, 0.3, 0.6);
    par(world, "dragonbreath", S.x, altY + 0.5, S.z, 60, 1.2, 0.2, 1.2, 0.05);
    halka(world, "endRod", null, S.x, altY + 0.4, S.z, 0.6, 28, 0, true, 0.5);

    sesCal(world, "entity.generic.explode", S.x, altY, S.z, 1.0, 0.8);
}
```
