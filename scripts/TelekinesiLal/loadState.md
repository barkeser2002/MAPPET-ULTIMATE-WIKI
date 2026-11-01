# TelekinesiLal.js — loadState() (satır 64)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    try {
        var s = JSON.parse(String(raw));
        if (!s.mode) s.mode = "idle";
        if (!s.owner) s.owner = OWNER;
        if (!s.target) s.target = "";
        if (!s.broken) s.broken = {};
        if (!s.restores) s.restores = [];
        if (!s.tick) s.tick = 0;
        if (!s.throwTick) s.throwTick = 0;
        if (!s.throwTotal) s.throwTotal = THROW_TICKS;
        if (!isFiniteNumber(s.lastX)) s.lastX = s.startX || 0;
        if (!isFiniteNumber(s.lastY)) s.lastY = s.startY || 0;
        if (!isFiniteNumber(s.lastZ)) s.lastZ = s.startZ || 0;
        return s;
    } catch (e) {
        return defaultState();
    }
}
```
