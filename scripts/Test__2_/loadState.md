# Test (2).js — loadState() (satır 26)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();
    try {
        var s = JSON.parse(String(raw));
        if (!s.traps) s.traps = [];
        if (!s.locked) s.locked = {};
        if (!s.vanish) s.vanish = {};
        if (!s.tick) s.tick = 0;
        if (!s.ring) s.ring = 0;
        return s;
    } catch (e) {
        return defaultState();
    }
}
```
