# TelekineziByPolat2.js — par() (satır 94)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function par(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!PARTIKUL) return;

    var t = ptip(ad);

    if (t === null) return;

    try { world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}
```
