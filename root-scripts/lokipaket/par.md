# lokipaket.js — par() (satır 894)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKTLER
// ---------------------------------------------------
function par(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!EFEKT) return;

    try
    {
        var t = mappet.getParticleType(ad);

        if (t !== null && t !== undefined) world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz);
    }
    catch (err) {}
}
```
