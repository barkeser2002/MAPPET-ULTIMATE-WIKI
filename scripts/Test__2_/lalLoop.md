# Test (2).js — lalLoop() (satır 421)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function lalLoop(c) {
    var runId = Number(c.getValue("lal_run_id"));
    if (Number(mappet.get(RUN_KEY)) !== runId) return;

    var s = loadState();
    s.tick++;
    if (s.tick > 1000000) s.tick = 0;

    keepLockedPlayers(c, s);

    if (s.tick % 2 === 0) {
        renderTraps(c, s);
        checkTrapCatches(c, s);
    }

    if (s.tick % 3 === 0) {
        s.ring++;
        if (s.ring > 8) s.ring = 1;
        renderLockedRings(c, s);
    }

    saveState(s);
    c.scheduleScript("lalLoop", 1);
}
```
