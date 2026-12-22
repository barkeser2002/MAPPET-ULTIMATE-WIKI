# skull.js — part() (satır 163)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- parcacik / ses
function part(world, type, x, y, z, r, g, b)
{
    // reddust: n = 0 iken ofsetler renk (r,g,b) olur
    world.spawnParticles(type, true, x, y, z, 0, r, g, b, 1.0);
}
```
