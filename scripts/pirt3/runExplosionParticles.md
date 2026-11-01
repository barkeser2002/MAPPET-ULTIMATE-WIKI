# pirt3.js — runExplosionParticles() (satır 396)

[← pirt3.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](runExplosionParticles-2.md)

```javascript
function runExplosionParticles(c) {
    var world = c.getWorld();
    var cx = c.getValue("hitCx");
    var cy = c.getValue("hitCy");
    var cz = c.getValue("hitCz");
    var animTick = c.getValue("explosionAnimTick");

    if (cx === null || cy === null || cz === null || animTick === null) {
        return;
    }

    var maxAnimTick = 15;
    if (animTick > maxAnimTick) {
        return;
    }

    var p1 = SPELL_CONFIG.PARTICLE_EXPLODE_1; // smoke
    var p2 = SPELL_CONFIG.PARTICLE_EXPLODE_2; // fallingdust
    var p3 = SPELL_CONFIG.PARTICLE_EXPLODE_3; // portal

    var t = animTick / maxAnimTick;
    var R = SPELL_CONFIG.CRATER_RADIUS;

    var layersCount = 8;
    for (var l = 0; l <= layersCount; l++) {
        var relYStart = l / layersCount;
        var dyStart = relYStart * R;
        var rStart = Math.sqrt(R * R - dyStart * dyStart);

        var relYEnd = (l / layersCount) * 2.0 - 1.0;
        var dyEnd = relYEnd * R;
        var rEnd = Math.sqrt(R * R - dyEnd * dyEnd);

        var dyCurrent = (1.0 - t) * dyStart + t * dyEnd;
        var rCurrent = (1.0 - t) * rStart + t * rEnd;

        var expansion = 1.0 + 0.12 * t;
        var currentRadius = rCurrent * expansion;
        var py = cy + dyCurrent;

        var particlesOnRing = Math.floor(currentRadius * 2.2);
        if (particlesOnRing < 8) particlesOnRing = 8;
        if (particlesOnRing > 60) particlesOnRing = 60;

        for (var p = 0; p < particlesOnRing; p++) {
            var angle = (p / particlesOnRing) * 2.0 * Math.PI;
            var rotAngle = angle + animTick * 0.08;

            var px = cx + currentRadius * Math.cos(rotAngle);
```
