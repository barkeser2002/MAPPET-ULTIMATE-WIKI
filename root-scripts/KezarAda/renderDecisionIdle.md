# KezarAda.js — renderDecisionIdle() (satır 447)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function renderDecisionIdle(c, state, tick)
{
    ring(c, state.targetX, state.targetY + 0.1, state.targetZ, RITUAL_RADIUS, 40, "reddust", true);
    var pts = pillarPoints(state.targetX, state.targetY, state.targetZ);
    for (var i = 0; i < pts.length; i++) drawPillar(c, pts[i].x, state.targetY, pts[i].z, PILLAR_HEIGHT, tick);
}
```
