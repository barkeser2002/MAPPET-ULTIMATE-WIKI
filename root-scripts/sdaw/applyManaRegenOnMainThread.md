# sdaw.js — applyManaRegenOnMainThread() (satır 373)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyManaRegenOnMainThread(server, playerName) {
    var state = MANA_LOOPS[playerName];
    if (state === null || state === undefined) {
        return;
    }

    var freshPlayer = null;
    try {
        freshPlayer = server.getPlayer(playerName);
    } catch (ex) {
        freshPlayer = null;
    }

    if (freshPlayer === null || freshPlayer === undefined) {
        stopManaRegenLoop(playerName);
        return;
    }

    var uiContext = null;
    try {
        uiContext = freshPlayer.getUIContext();
    } catch (ex2) {
        uiContext = null;
    }

    if (uiContext === null || uiContext === undefined || uiContext.isClosed()) {
        stopManaRegenLoop(playerName);
        return;
    }

    var fakeContext = { getSubject: function () { return freshPlayer; } };

    var current = getMana(fakeContext);
    if (current < CFG.DEFAULT_MAX_MANA) {
        setMana(fakeContext, current + CFG.MANA_REGEN_AMOUNT);
        refreshManaLabel(fakeContext, uiContext);
    }
}
```
