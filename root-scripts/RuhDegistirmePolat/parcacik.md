# RuhDegistirmePolat.js — parcacik() (satır 163)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function parcacik(p, ad, adet)
{
    try
    {
        var pos = p.getPosition();

        p.getWorld().spawnParticles(mappet.getParticleType(ad), true, pos.x, pos.y + 1, pos.z, adet, 0.4, 0.8, 0.4, 0.5);
    }
    catch (err) {}
}
```
