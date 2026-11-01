# Darklord.js — playBloodReturnPulse() (satır 1574)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function playBloodReturnPulse(world, pool, coord, changed)
{
    if (!coord) coord = { x: pool.x, y: pool.y, z: pool.z };

    var x = Number(coord.x || pool.x) + 0.5;
    var y = Number(coord.y || pool.y) + 0.8;
    var z = Number(coord.z || pool.z) + 0.5;
    var pitch = 0.48 + Math.random() * 0.18;
    var volume = Math.min(1.0, 0.48 + Number(changed || 1) * 0.018);

    play(world, "minecraft:block.lava.extinguish", x, y, z, volume, pitch);
    if (Math.random() < 0.45)
    {
        play(world, "minecraft:entity.slime.squish", x, y, z, volume * 0.68, pitch + 0.12);
    }
}
```
