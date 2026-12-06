# portalgunwhiteezoic.js — portalFlash() (satır 353)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalFlash(world, point) {
    var particle = mappet.getParticleType("cloud");
    if (!particle) return;

    world.spawnParticles(particle, false,
        point.x, point.y + 0.85, point.z,
        12, 0.34, 0.55, 0.34, 0.04, 0);
}
```
