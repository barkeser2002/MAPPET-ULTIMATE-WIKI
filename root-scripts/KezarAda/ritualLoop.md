# KezarAda.js — ritualLoop() (satır 224)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ritualLoop-2.md)

```javascript
function ritualLoop(c, runId)
{
    var state = loadState();
    if (!state.active || String(state.runId) !== String(runId)) return;

    var owner = findPlayer(c, state.owner || OWNER);
    var target = findPlayer(c, state.target);

    if (state.phase === "prepare")
    {
        if (!owner || !target)
        {
            clearState();
            return;
        }

        if (!sameDimension(owner, target) || distanceSqBetween(owner, target) > (ADA_RANGE + 2.0) * (ADA_RANGE + 2.0))
        {
            send(owner, "\u00a7cHedef adak menzilinden koptu.");
            clearState();
            return;
        }

        var pos = getPos(target);
        var dx = pos.x - state.startX;
        var dy = pos.y - state.startY;
        var dz = pos.z - state.startZ;
        var movedSq = dx * dx + dy * dy + dz * dz;

        if (movedSq > STILL_MOVE_LIMIT * STILL_MOVE_LIMIT)
        {
            send(owner, "\u00a77Ruh kipirdadi; adak cemberi acilmadan sondü.");
            softFizzle(c, state);
            clearState();
            return;
        }

        if (state.tick % 20 === 0)
        {
            renderPrepare(c, state, state.tick);
        }

        state.tick++;

        if (state.tick >= STILL_TICKS)
        {
            beginRitual(c, owner, target, state);
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "ritual")
    {
        if (!owner || !target)
        {
            clearState();
            return;
        }

        forceLockTarget(target, state);
        renderRitual(c, state, state.tick);

        state.tick++;
```
