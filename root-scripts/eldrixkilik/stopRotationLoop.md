# eldrixkilik.js — stopRotationLoop() (satır 367)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopRotationLoop(playerName) {
    if (playerName === null || playerName === undefined) {
        return;
    }

    var state = ROTATION_LOOPS[playerName];
    if (state !== null && state !== undefined) {
        try {
            if (state.timer !== null && state.timer !== undefined) {
                state.timer.cancel();
            }
        } catch (ex) {
        }
        delete ROTATION_LOOPS[playerName];
    }
}
```
