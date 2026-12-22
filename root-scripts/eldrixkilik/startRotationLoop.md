# eldrixkilik.js — startRotationLoop() (satır 259)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function startRotationLoop(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var playerName = p.getName();
    stopRotationLoop(playerName);

    try {
        var TimerClass = Java.type("java.util.Timer");
        var TimerTaskClass = Java.type("java.util.TimerTask");

        var timer = new TimerClass("MorphPreviewRotation-" + playerName, true);
        var state = { timer: timer, yaw: 0 };

        ROTATION_LOOPS[playerName] = state;

        var task = new TimerTaskClass({
            run: function () {
                tickRotation(c, playerName);
            }
        });

        timer.scheduleAtFixedRate(task, 0, CFG.ROTATE_INTERVAL_MS);
    } catch (ex) {
        stopRotationLoop(playerName);
    }
}
```
