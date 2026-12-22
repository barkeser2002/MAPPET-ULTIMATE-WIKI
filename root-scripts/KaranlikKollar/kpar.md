# KaranlikKollar.js — kpar() (satır 131)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kpar(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!PARTIKUL) return;

    var t = ptip(ad);

    if (t === null) return;

    try { world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}
```
