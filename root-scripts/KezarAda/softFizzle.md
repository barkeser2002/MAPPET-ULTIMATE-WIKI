# KezarAda.js — softFizzle() (satır 495)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function softFizzle(c, state)
{
    ring(c, state.targetX, state.targetY + 0.05, state.targetZ, 1.2, 24, "smoke", false);
    playAtState(c, state, "minecraft:block.fire.extinguish", 0.45, 0.6);
}
```
