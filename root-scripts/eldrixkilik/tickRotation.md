# eldrixkilik.js — tickRotation() (satır 289)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function tickRotation(c, playerName) {
    var state = ROTATION_LOOPS[playerName];
    if (state === null || state === undefined) {
        return;
    }

    try {
        var server = c.getServer();
        if (server === null || server === undefined) {
            stopRotationLoop(playerName);
            return;
        }

        var mcServer = server.getMinecraftServer();
        if (mcServer === null || mcServer === undefined) {
            stopRotationLoop(playerName);
            return;
        }

        mcServer.addScheduledTask(function () {
            applyRotationOnMainThread(server, playerName);
        });
    } catch (ex) {
        stopRotationLoop(playerName);
    }
}
```
