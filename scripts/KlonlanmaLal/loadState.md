# KlonlanmaLal.js — loadState() (satır 50)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    try {
        var s = JSON.parse(String(raw));
        if (!s.cloneIds) s.cloneIds = [];
        if (!s.owner) s.owner = OWNER;
        if (!s.count) s.count = DEFAULT_COUNT;
        if (!s.tick) s.tick = 0;
        if (!s.runId) s.runId = 0;
        return s;
    } catch (e) {
        return defaultState();
    }
}
```
