# pentagram.js — drawPurpleCircle() (satır 121)

[← pentagram.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawPurpleCircle(world, pPortal, pRed, cx, cy, cz, radius, count, rotOffset) {
    for (var i = 0; i < count; i++) {
        var angle = rotOffset + (i / count) * 2.0 * Math.PI;
        var px = cx + radius * Math.cos(angle);
        var pz = cz + radius * Math.sin(angle);

        if (pPortal !== null) {
            world.spawnParticles(pPortal, true, px, cy, pz, 1, 0.01, 0.003, 0.01, 0);
        }
        // Renk maviye kaydirildi: R dusuruldu, B artirildi
        if (pRed !== null && i % 3 === 0) {
            world.spawnParticles(pRed, true, px, cy, pz, 0, 0.20, 0.10, 1.0, 1);
        }
    }
}
```
