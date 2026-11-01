# TelekinesiLal.js — kisilLoop() (satır 224)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function kisilLoop(c) {
    var s = loadState();
    var w = c.getWorld();
    var changed = restoreDue(w, s, false);

    if (!s.active) {
        if (s.restores.length > 0) {
            saveState(s);
            c.scheduleScript("kisilLoop", RESTORE_INTERVAL);
        } else if (changed) {
            saveState(s);
        }
        return;
    }

    var owner = findPlayer(c, s.owner);
    var target = findEntityByUuid(c, s.target);
    if (!owner || !target) {
        s.active = false;
        s.mode = "idle";
        saveState(s);
        if (s.restores.length > 0) c.scheduleScript("kisilLoop", RESTORE_INTERVAL);
        return;
    }

    if (s.mode === "throw") {
        tickThrow(c, w, owner, target, s);
    } else {
        tickHold(c, w, owner, target, s);
    }

    saveState(s);
    c.scheduleScript("kisilLoop", LOOP_INTERVAL);
}
```
