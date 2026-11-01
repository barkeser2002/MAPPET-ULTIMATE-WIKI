# Darklord.js — spawnDomainBuildFx() (satır 2642)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnDomainBuildFx(world, item)
{
    if (!item) return;
    spawnDbParticle(world, "cloud", item.x + 0.5, item.y + 0.5, item.z + 0.5, 3, 0.18, 0.18, 0.18, 0.01);
    spawnDbParticle(world, "crit", item.x + 0.5, item.y + 0.5, item.z + 0.5, 2, 0.08, 0.08, 0.08, 0.02);
}
```
