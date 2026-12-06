# sekmeasasiwhiteezoic.js — sekmeRing() (satır 177)

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekmeRing(world, primaryName, accentName, x, y, z, radius, count, offset) {
    var primary = mappet.getParticleType(primaryName);
    var accent = mappet.getParticleType(accentName);

    for (var i = 0; i < count; i++) {
        var particle = i % 4 === 0 && accent ? accent : primary;
        if (!particle) continue;

        var angle = offset + i * Math.PI * 2 / count;
        world.spawnParticles(particle, false,
            x + Math.cos(angle) * radius, y, z + Math.sin(angle) * radius,
            1, 0, 0, 0, 0, 0);
    }
}
```
