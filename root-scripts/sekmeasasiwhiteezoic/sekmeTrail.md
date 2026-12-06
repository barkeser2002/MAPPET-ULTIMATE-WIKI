# sekmeasasiwhiteezoic.js — sekmeTrail() (satır 137)

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekmeTrail(world, pos, frame, forwardX, forwardZ) {
    var motionAngle = frame * 0.48;
    var x = pos.x - forwardX * 0.24;
    var z = pos.z - forwardZ * 0.24;
    var side = Math.cos(motionAngle) * 0.36;
    var rise = Math.sin(motionAngle) * 0.28;
    var sideX = forwardZ * side;
    var sideZ = -forwardX * side;

    sekmeParticles(world, "endRod", x + sideX, pos.y + 0.52 + rise, z + sideZ,
        2, 0.04, 0.04, 0.04, 0.01);
    sekmeParticles(world, "witchMagic", x - sideX, pos.y + 0.52 - rise, z - sideZ,
        2, 0.04, 0.04, 0.04, 0.01);

    if (frame % 4 === 0) {
        sekmeParticles(world, "fireworksSpark", x, pos.y + 0.38, z,
            5, 0.14, 0.15, 0.14, 0.025);
    }
}
```
