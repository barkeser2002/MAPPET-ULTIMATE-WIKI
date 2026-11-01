# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 14/38 · [önceki](transparentOwnerMorphNbt-13.md) · [sonraki](transparentOwnerMorphNbt-15.md)

```javascript
function drawOpening(world, state)
{
    var p = Math.min(1.0, state.tick / OPENING_TICKS);
    var ease = p * p * (3 - 2 * p);
    var r = Math.max(0.7, state.radius * ease);
    var y = state.centerY + 0.2 + ease * 4.2;
    var twist = state.tick * 0.48;

    ring(world, state, state.centerY + 0.12, r, "fireworksSpark", 72, twist);
    ring(world, state, state.centerY + 0.75 + ease * 0.8, r * 0.92, "portal", 58, -twist * 0.8);
    ring(world, state, y, r * 0.72, "spellWitch", 48, twist * 1.15);
    ring(world, state, state.centerY + 5.2 * ease, Math.max(0.5, r * 0.34), "portal", 36, -twist * 1.6);

    spawnFx(world, "portal", state.centerX, state.centerY + 1.2, state.centerZ, 22, r * 0.05, 0.55, r * 0.05, 0.09);
    spawnFx(world, "spellWitch", state.centerX, state.centerY + 2.2, state.centerZ, 12, r * 0.03, 0.45, r * 0.03, 0.05);

    if (state.tick === 2)
    {
        play(world, "minecraft:block.beacon.activate", state.centerX, state.centerY + 1.0, state.centerZ, 1.8, 0.58);
        play(world, "minecraft:block.enchantment_table.use", state.centerX, state.centerY + 1.0, state.centerZ, 1.2, 0.45);
    }
    else if (state.tick === 9)
    {
        play(world, "minecraft:block.portal.travel", state.centerX, state.centerY + 1.0, state.centerZ, 1.6, 0.65);
        play(world, "minecraft:entity.evocation_illager.prepare_attack", state.centerX, state.centerY + 1.0, state.centerZ, 1.3, 0.55);
    }
    else if (state.tick === 18)
    {
        play(world, "minecraft:entity.lightning.thunder", state.centerX, state.centerY + 1.0, state.centerZ, 0.9, 1.35);
```
