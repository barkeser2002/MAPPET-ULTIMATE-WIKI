# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 15/38 · [önceki](transparentOwnerMorphNbt-14.md) · [sonraki](transparentOwnerMorphNbt-16.md)

```javascript
        play(world, "minecraft:entity.elder_guardian.curse", state.centerX, state.centerY + 1.0, state.centerZ, 1.4, 0.72);
    }
    else if (state.tick === 30)
    {
        play(world, "minecraft:block.end_portal.spawn", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.88);
        play(world, "minecraft:block.beacon.power_select", state.centerX, state.centerY + 1.0, state.centerZ, 1.2, 0.7);
    }
}

function endBurst(world, state)
{
    ring(world, state, state.centerY + 0.35, state.radius * 1.05, "fireworksSpark", 80, 0);
    ring(world, state, state.centerY + 2.1, state.radius * 0.88, "portal", 64, 0.7);
    ring(world, state, state.centerY + 4.2, state.radius * 0.48, "spellWitch", 44, -0.7);
    spawnFx(world, "smoke", state.centerX, state.centerY + 1.2, state.centerZ, 120, state.radius * 0.24, 1.0, state.radius * 0.24, 0.06);
    spawnFx(world, "fireworksSpark", state.centerX, state.centerY + 2.0, state.centerZ, 95, state.radius * 0.18, 0.9, state.radius * 0.18, 0.08);
    play(world, "minecraft:block.glass.break", state.centerX, state.centerY + 1.0, state.centerZ, 2.4, 0.55);
    play(world, "minecraft:block.portal.travel", state.centerX, state.centerY + 1.0, state.centerZ, 1.5, 0.45);
    play(world, "minecraft:entity.endermen.teleport", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.45);
}

function drawBreaking(world, state)
{
    var p = Math.min(1.0, state.breakTick / BREAK_TICKS);
    var inv = 1.0 - p;
    var twist = state.breakTick * 0.7;
    var base = Math.max(0.3, state.radius * inv);

    ring(world, state, state.centerY + 0.25 + p * 0.4, state.radius * (1.04 + p * 0.18), "fireworksSpark", 72, twist);
```
