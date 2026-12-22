# PolatCiftPortal.js — par() (satır 238)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek paket partikül. n > 0: n adet, (dx,dy,dz) rastgele yayılma, hiz = hız
// n = 0: tek partikül, hareket yönü/hızı = hiz * (dx,dy,dz)  (negatif hiz = ters yön)
function par(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!PARTIKUL) return;

    var t = ptip(ad);

    if (t === null) return;

    try { world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}
```
