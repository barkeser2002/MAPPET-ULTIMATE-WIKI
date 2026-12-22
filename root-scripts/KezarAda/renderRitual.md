# KezarAda.js — renderRitual() (satır 404)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function renderRitual(c, state, tick)
{
    var x = state.targetX;
    var y = state.targetY;
    var z = state.targetZ;
    var p = tick / RITUAL_TICKS;
    if (p < 0) p = 0;
    if (p > 1) p = 1;

    if (tick % 2 === 0)
    {
        ring(c, x, y + 0.08, z, RITUAL_RADIUS, 72, "reddust", true);
        ring(c, x, y + 0.11, z, RITUAL_RADIUS * 0.92, 52, "smoke", false);
    }

    var h = Math.max(0.35, PILLAR_HEIGHT * Math.min(1.0, p * 1.55));
    var pillars = pillarPoints(x, y, z);

    for (var i = 0; i < pillars.length; i++)
    {
        drawPillar(c, pillars[i].x, y, pillars[i].z, h, tick);
    }

    if (p > 0.56)
    {
        var beamP = (p - 0.56) / 0.44;
        for (var j = 0; j < pillars.length; j++)
        {
            drawBeamToTarget(c, pillars[j].x, y + h, pillars[j].z, x, y + 1.25, z, beamP);
        }
    }

    if (tick % 20 === 0)
    {
        playAtState(c, state, "minecraft:block.portal.ambient", 0.25, 0.55 + p * 0.45);
    }

    if (tick === 1 || tick === 100 || tick === 200 || tick === 285)
    {
        playAtState(c, state, "minecraft:block.anvil.land", 0.38, 1.8 - p);
    }
}
```
