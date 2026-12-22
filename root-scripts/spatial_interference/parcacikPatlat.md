# spatial_interference.js — parcacikPatlat() (satır 616)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function parcacikPatlat(p, L)
{
    try
    {
        var dunya = p.getWorld();
        var n = 2 + Math.round(L * 2);
        var tipler = ["crit", "portal", "smoke"];

        for (var i = 0; i < 3; i++)
        {
            var tip = mappet.getParticleType(rastgele(tipler));
            var pt = yakinNokta(p, 2);

            if (tip !== null && tip !== undefined) dunya.spawnParticles(p, tip, true, pt.x, pt.y, pt.z, n, 0.2, 0.3, 0.2, 0.3);
        }
    }
    catch (err) {}
}
```
