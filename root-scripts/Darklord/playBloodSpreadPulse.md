# Darklord.js — playBloodSpreadPulse() (satır 1502)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function playBloodSpreadPulse(world, pool, coord, changed)
{
    if (!coord) coord = { x: pool.x, y: pool.y, z: pool.z };

    var x = Number(coord.x || pool.x) + 0.5;
    var y = Number(coord.y || pool.y) + 0.8;
    var z = Number(coord.z || pool.z) + 0.5;
    var pitch = 0.32 + Math.random() * 0.18;
    var volume = Math.min(1.15, 0.58 + Number(changed || 1) * 0.025);

    play(world, "minecraft:block.slime.place", x, y, z, volume, pitch);
    play(world, "minecraft:entity.slime.squish", x, y, z, volume * 0.78, pitch + 0.18);

    if (Math.random() < 0.52)
    {
        play(world, "minecraft:block.lava.pop", x, y, z, 0.62, 0.42 + Math.random() * 0.16);
    }

    if (Math.random() < 0.25)
    {
        play(world, "minecraft:entity.wither.hurt", pool.x, pool.y + 0.6, pool.z, 0.32, 0.35);
    }
}
```
