# KezarAda.js — collapseAt() (satır 484)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function collapseAt(c, state, soft)
{
    for (var i = 0; i < 8; i++)
    {
        ring(c, state.targetX, state.targetY + 0.1 + i * 0.12, state.targetZ, Math.max(0.4, RITUAL_RADIUS - i * 0.45), 40, i % 2 === 0 ? "smoke" : "reddust", i % 2 !== 0);
    }

    particle(c, "portal", state.targetX, state.targetY + 1.0, state.targetZ, 1.0, 1.0, 1.0, 0.06, soft ? 25 : 60);
    playAtState(c, state, soft ? "minecraft:block.glass.break" : "minecraft:entity.endermen.teleport", 0.75, soft ? 0.55 : 0.35);
}
```
