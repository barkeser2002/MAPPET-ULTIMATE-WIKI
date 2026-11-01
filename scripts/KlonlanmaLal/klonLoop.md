# KlonlanmaLal.js — klonLoop() (satır 290)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function klonLoop(c) {
    var s = loadState();
    if (!s.active) return;

    var run = Number(c.getValue("klon_run_id"));
    if (run && Number(s.runId) !== run) return;

    var owner = findOwner(c, s.owner);
    if (!owner) {
        c.setValue("klon_run_id", s.runId);
        c.scheduleScript("klonLoop", 20);
        return;
    }

    s.tick = Number(s.tick || 0) + 1;
    var ownerMoving = isOwnerMoving(owner);

    var alive = [];
    for (var i = 0; i < s.cloneIds.length; i++) {
        var clone = getEntity(c, s.cloneIds[i]);

        if (!clone) {
            var pos = owner.getPosition();
            var off = offsetFor(owner, i, Math.max(1, s.count), 1.2, s.tick);
            clone = createCloneEntity(c, owner, pos.x + off.x, pos.y, pos.z + off.z, i);
        }

        if (clone) {
            updateClone(c, owner, clone, i, Math.max(1, s.count), s.tick, ownerMoving);
            alive.push(clone.getUniqueId());
        }
    }

    while (alive.length < s.count) {
        var idx = alive.length;
        var p = owner.getPosition();
        var extra = offsetFor(owner, idx, s.count, 1.2, s.tick);
        var created = createCloneEntity(c, owner, p.x + extra.x, p.y, p.z + extra.z, idx);
        if (!created) break;
        updateClone(c, owner, created, idx, s.count, s.tick, ownerMoving);
        alive.push(created.getUniqueId());
    }

    s.cloneIds = alive;
    saveState(s);

    c.setValue("klon_run_id", s.runId);
    c.scheduleScript("klonLoop", LOOP_INTERVAL);
}
```
