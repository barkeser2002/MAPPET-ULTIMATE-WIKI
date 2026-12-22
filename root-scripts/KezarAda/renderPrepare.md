# KezarAda.js — renderPrepare() (satır 397)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function renderPrepare(c, state, tick)
{
    var pulse = 0.8 + (tick / STILL_TICKS) * 1.8;
    ring(c, state.targetX, state.targetY + 0.05, state.targetZ, pulse, 24, "smoke", false);
    playAtState(c, state, "minecraft:block.enchantment_table.use", 0.15, 0.45 + tick / 260.0);
}
```
