# portalgunwhiteezoic.js — drawPortalRing() (satır 334)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawPortalRing(world, point, particleName, phase) {
    var particle = mappet.getParticleType(particleName);
    if (!particle) return;

    var sideX = Math.cos(point.yaw);
    var sideZ = Math.sin(point.yaw);

    for (var i = 0; i < 12; i++) {
        var angle = phase + i * Math.PI / 6;
        var horizontal = Math.cos(angle) * 0.7;

        world.spawnParticles(particle, false,
            point.x + horizontal * sideX,
            point.y + 1.05 + Math.sin(angle) * 1.0,
            point.z + horizontal * sideZ,
            1, 0, 0, 0, 0, 0);
    }
}
```
