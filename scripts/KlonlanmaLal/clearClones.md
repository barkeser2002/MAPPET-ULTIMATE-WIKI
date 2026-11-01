# KlonlanmaLal.js — clearClones() (satır 266)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearClones(c, deactivate) {
    var s = loadState();
    var world = c.getWorld();

    for (var i = 0; i < s.cloneIds.length; i++) {
        var e = getEntity(c, s.cloneIds[i]);
        if (e) {
            try {
                var p = e.getPosition();
                vanishBurst(world, p.x, p.y + 1.0, p.z, i);
                e.remove();
            } catch (err) {}
        }
    }

    if (deactivate) {
        s.active = false;
        s.cloneIds = [];
        s.runId = nowMs();
        saveState(s);
        mappet.set(RUN_KEY, String(s.runId));
    }
}
```
