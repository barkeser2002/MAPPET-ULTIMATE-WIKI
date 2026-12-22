# ceo_poster.js — parca() (satır 100)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function parca(pl, tip, x, y, z, n, dx, dy, dz, hiz)
{
    try { pl.getWorld().spawnParticles(mappet.getParticleType(tip), true, x, y, z, n, dx, dy, dz, hiz); } catch (e) {}
}
```
