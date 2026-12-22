# KezarAda.js — renderDeathWait() (satır 454)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function renderDeathWait(c, state, tick)
{
    var r = RITUAL_RADIUS * (1.0 - Math.min(0.85, tick / DEATH_DELAY_TICKS));
    ring(c, state.targetX, state.targetY + 0.16, state.targetZ, Math.max(0.6, r), 48, "smoke", false);
    if (tick % 10 === 0) particle(c, "portal", state.targetX, state.targetY + 1.0, state.targetZ, 0.7, 0.9, 0.7, 0.02, 12);
}
```
