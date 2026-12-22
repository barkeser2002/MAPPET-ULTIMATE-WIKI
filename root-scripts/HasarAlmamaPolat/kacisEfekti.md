# HasarAlmamaPolat.js — kacisEfekti() (satır 388)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function kacisEfekti(world, x, y, z)
{
    try
    {
        world.spawnParticles(mappet.getParticleType("cloud"), false, x, y + 1, z, 8, 0.2, 0.4, 0.2, 0.02);
    }
    catch (err) {}
}
```
