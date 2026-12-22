# KezarAda.js — ritualLoop() (satır 224)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ritualLoop-2.md)

```javascript
    if (state.phase === "wish")
    {
        if (state.tick % 10 === 0) renderWishIdle(c, state, state.tick);
        state.tick++;
        saveState(state);
        scheduleLoop(c, runId);
        return;
    }

    if (state.phase === "closing")
    {
        renderClosing(c, state, state.tick);
        state.tick++;

        if (state.tick >= CLOSE_TICKS)
        {
            collapseAt(c, state, false);
            clearState();
            return;
        }

        saveState(state);
        scheduleLoop(c, runId);
        return;
    }
}
```
