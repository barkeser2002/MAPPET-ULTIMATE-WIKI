# sekmeasasiwhiteezoic.js — sekmeLanding() (satır 157)

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekmeLanding(c, world, pos) {
    var x = Number(pos.x);
    var y = Number(pos.y);
    var z = Number(pos.z);

    world.playSound("minecraft:block.slime.place", x, y, z, 0.85, 0.60);
    sekmeRing(world, "cloud", "crit", x, y + 0.12, z, 0.68, 16, 0.10);
    sekmeParticles(world, "cloud", x, y + 0.15, z,
        14, 0.34, 0.09, 0.34, 0.045);

    var dimension = Number(world.getDimensionId());
    c.scheduleScript(2, function (event) {
        var landingWorld = event.getServer().getWorld(dimension);
        if (!landingWorld) return;

        sekmeRing(landingWorld, "witchMagic", "endRod",
            x, y + 0.15, z, 1.25, 20, 0.25);
    });
}
```
