# zincirkanca.js — drawChain() (satır 213)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawChain(world, a, b, frame) {
    var link = mappet.getParticleType("endRod");
    var spark = mappet.getParticleType("crit");

    var dx = b.x - a.x;
    var dy = b.y - a.y;
    var dz = b.z - a.z;
    var length = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var segments = Math.max(4, Math.min(28, Math.ceil(length * 2)));

    for (var i = 1; i <= segments; i++) {
        var t = i / segments;
        var sag = Math.sin(t * Math.PI) * 0.13;
        var type = (i + frame) % 4 === 0 && spark ? spark : link;

        if (type) {
            world.spawnParticles(type, false,
                a.x + dx * t, a.y + dy * t - sag, a.z + dz * t,
                1, 0, 0, 0, 0, 0);
        }
    }
}
```
