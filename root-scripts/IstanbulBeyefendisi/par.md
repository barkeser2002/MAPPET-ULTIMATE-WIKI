# IstanbulBeyefendisi.js — par() (satır 996)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKTLER (ince altin parilti, hafif bulut; abartisiz)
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
