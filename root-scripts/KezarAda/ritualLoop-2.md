# KezarAda.js — ritualLoop() (satır 224)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ritualLoop.md) · [sonraki](ritualLoop-3.md)

```javascript
        if (state.tick >= RITUAL_TICKS)
        {
            state.phase = "decision";
            state.tick = 0;
            saveState(state);
            send(owner, "\u00a78Cember tamamlandi. \u00a77/adabitir \u00a78veya \u00a77/adaiptal");
            playAtState(c, state, "minecraft:block.beacon.activate", 0.8, 0.7);
            scheduleLoop(c, runId);
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "decision")
    {
        if (target) forceLockTarget(target, state);
        if (state.tick % 2 === 0) renderDecisionIdle(c, state, state.tick);
        state.tick++;
        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "death_delay")
    {
        if (state.tick % 2 === 0) renderDeathWait(c, state, state.tick);
        state.tick++;

        if (state.tick >= DEATH_DELAY_TICKS)
        {
            state.phase = "wish";
            state.tick = 0;
            saveState(state);

            if (owner)
            {
                send(owner, DEATH_TAG + "Kezar... adak sustu. Simdi karanligin duyacagi dilegi soyle.");
                titleRaw(c, getName(owner), "\u00a70Death", "\u00a78Dilegini fisilda...");
                playAtEntity(owner, "minecraft:entity.endermen.stare", 0.55, 0.55);
            }

            scheduleLoop(c, runId);
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }
```
