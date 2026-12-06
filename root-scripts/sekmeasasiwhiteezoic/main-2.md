# sekmeasasiwhiteezoic.js — main() (satır 9)

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    var world = player.getWorld();
    var x = position.x;
    var y = position.y;
    var z = position.z;

    sekmeRing(world, "endRod", "fireworksSpark", x, y + 0.12, z, 0.48, 16, 0);
    sekmeParticles(world, "cloud", x, y + 0.10, z, 16, 0.25, 0.06, 0.25, 0.045);
    sekmeParticles(world, "fireworksSpark", x - forwardX * 0.35, y + 0.28,
        z - forwardZ * 0.35, 10, 0.19, 0.15, 0.19, 0.05);

    world.playSound("minecraft:block.slime.place", x, y, z, 0.85, 0.75);
    world.playSound("minecraft:entity.firework.launch", x, y, z, 0.85, 1.25);
    player.sendActionBar("§b§lSEKME!");
}
```
