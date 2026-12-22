# KezarAda.js — renderWishIdle() (satır 461)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function renderWishIdle(c, state, tick)
{
    if (tick % 20 === 0)
    {
        playAtState(c, state, "minecraft:block.portal.ambient", 0.18, 0.35);
    }

    ring(c, state.targetX, state.targetY + 0.1, state.targetZ, 1.5, 22, "smoke", false);
}
```
