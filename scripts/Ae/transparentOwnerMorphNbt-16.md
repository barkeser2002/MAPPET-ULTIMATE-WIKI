# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 16/38 · [önceki](transparentOwnerMorphNbt-15.md) · [sonraki](transparentOwnerMorphNbt-17.md)

```javascript
    ring(world, state, state.centerY + 2.0 + p * 0.8, Math.max(0.5, base * 0.92), "portal", 56, -twist * 1.2);
    ring(world, state, state.centerY + 4.5 - p * 1.2, Math.max(0.4, base * 0.5), "spellWitch", 42, twist * 1.6);

    for (var i = 0; i < 20; i++)
    {
        var a = (i / 20) * Math.PI * 2 + twist;
        var r = state.radius * (0.35 + (i % 5) * 0.14 + p * 0.45);
        var x = state.centerX + Math.cos(a) * r;
        var y = state.centerY + 0.7 + (i % 6) * 0.65 * inv;
        var z = state.centerZ + Math.sin(a) * r;
        spawnFx(world, "smoke", x, y, z, 1, 0.08, 0.1, 0.08, 0.025);
        spawnFx(world, "fireworksSpark", x, y + 0.2, z, 1, 0.03, 0.05, 0.03, 0.05);
    }

    if (state.breakTick === 1)
    {
        play(world, "minecraft:block.glass.break", state.centerX, state.centerY + 1.0, state.centerZ, 2.6, 0.52);
        play(world, "minecraft:entity.elder_guardian.curse", state.centerX, state.centerY + 1.0, state.centerZ, 1.3, 0.42);
    }
    else if (state.breakTick === 10)
    {
        play(world, "minecraft:block.beacon.deactivate", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.6);
        play(world, "minecraft:entity.enderdragon.flap", state.centerX, state.centerY + 1.0, state.centerZ, 1.1, 0.7);
    }
    else if (state.breakTick === 20)
    {
        play(world, "minecraft:entity.generic.explode", state.centerX, state.centerY + 1.0, state.centerZ, 1.4, 0.7);
        play(world, "minecraft:block.portal.trigger", state.centerX, state.centerY + 1.0, state.centerZ, 1.4, 0.35);
    }
}

function keepInside(entity, state)
{
    var pos = entity.getPosition();
    var d = horizontalDistance(pos, state);
```
