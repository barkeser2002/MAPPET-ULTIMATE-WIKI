# lokianimasyon.js — par() (satır 1038)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKTLER (Loki: ye\u015fil-alt\u0131n sihir, \u0131\u015f\u0131nlanma k\u0131v\u0131lc\u0131m\u0131, sahte kopyalar)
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
