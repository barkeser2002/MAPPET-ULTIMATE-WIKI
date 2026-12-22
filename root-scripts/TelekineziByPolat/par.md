# TelekineziByPolat.js — par() (satır 43)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek paket partikul. n > 0: n adet, (dx,dy,dz) rastgele yayilma, hiz = hiz
// n = 0: tek partikul, hareket yonu/hizi = hiz * (dx,dy,dz)
function par(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!PARTIKUL) return;

    var t = ptip(ad);

    if (t === null) return;

    try { world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}
```
