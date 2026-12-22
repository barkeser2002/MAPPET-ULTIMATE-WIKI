# KezarAda.js — renderClosing() (satır 471)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function renderClosing(c, state, tick)
{
    var p = tick / CLOSE_TICKS;
    var r = 4.0 * (1.0 - p) + 0.2;
    ring(c, state.targetX, state.targetY + 0.1 + p * 2.5, state.targetZ, r, 60, tick % 2 === 0 ? "reddust" : "smoke", tick % 2 === 0);
    particle(c, "portal", state.targetX, state.targetY + 1.2 + p * 2.0, state.targetZ, 0.8, 1.2, 0.8, 0.03, 18);

    if (tick === 1 || tick === 55 || tick === 100)
    {
        playAtState(c, state, "minecraft:entity.endermen.teleport", 0.65, 0.55 + p);
    }
}
```
