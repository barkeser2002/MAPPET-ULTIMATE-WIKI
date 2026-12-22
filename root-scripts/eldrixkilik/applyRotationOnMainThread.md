# eldrixkilik.js — applyRotationOnMainThread() (satır 316)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyRotationOnMainThread(server, playerName) {
    var state = ROTATION_LOOPS[playerName];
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
        stopRotationLoop(playerName);
        return;
    }

    var uiContext = null;
    try {
        uiContext = freshPlayer.getUIContext();
    } catch (ex2) {
        uiContext = null;
    }

    if (uiContext === null || uiContext === undefined || uiContext.isClosed()) {
        stopRotationLoop(playerName);
        return;
    }

    var morphWidget = null;
    try {
        morphWidget = uiContext.get("morphPreview");
    } catch (ex3) {
        morphWidget = null;
    }

    if (morphWidget === null || morphWidget === undefined) {
        stopRotationLoop(playerName);
        return;
    }

    state.yaw = (state.yaw + CFG.ROTATE_STEP_DEG) % 360;

    try {
        morphWidget.rotation(CFG.ROTATE_PITCH, state.yaw);
    } catch (ex4) {
        stopRotationLoop(playerName);
    }
}
```
