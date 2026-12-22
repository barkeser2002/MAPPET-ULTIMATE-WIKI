# sdaw.js — stopManaRegenLoop() (satır 412)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopManaRegenLoop(playerName) {
    if (playerName === null || playerName === undefined) {
        return;
    }

    var state = MANA_LOOPS[playerName];
    if (state !== null && state !== undefined) {
        try {
            if (state.timer !== null && state.timer !== undefined) {
                state.timer.cancel();
            }
        } catch (ex) {
        }
        delete MANA_LOOPS[playerName];
    }
}
```
