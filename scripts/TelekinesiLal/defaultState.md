# TelekinesiLal.js — defaultState() (satır 41)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function defaultState() {
    return {
        active: false,
        mode: "idle",
        owner: OWNER,
        target: "",
        tick: 0,
        throwTick: 0,
        throwTotal: THROW_TICKS,
        startX: 0,
        startY: 0,
        startZ: 0,
        lastX: 0,
        lastY: 0,
        lastZ: 0,
        dirX: 0,
        dirY: 0,
        dirZ: 0,
        broken: {},
        restores: []
    };
}
```
