# pentagram.js — drawPurpleLine() (satır 137)

[← pentagram.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawPurpleLine(world, pPortal, pRed, x1, y1, z1, x2, y2, z2, steps) {
    for (var i = 0; i <= steps; i++) {
        var t = i / steps;
        var px = x1 + (x2 - x1) * t;
        var py = y1 + (y2 - y1) * t;
        var pz = z1 + (z2 - z1) * t;

        if (pPortal !== null) {
            world.spawnParticles(pPortal, true, px, py, pz, 1, 0.01, 0.003, 0.01, 0);
        }
        // Renk maviye kaydirildi: R dusuruldu, B artirildi
        if (pRed !== null && i % 2 === 0) {
            world.spawnParticles(pRed, true, px, py, pz, 0, 0.20, 0.10, 1.0, 1);
        }
    }
}
```
