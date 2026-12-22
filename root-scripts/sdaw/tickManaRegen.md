# sdaw.js — tickManaRegen() (satır 346)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function tickManaRegen(c, playerName) {
    var state = MANA_LOOPS[playerName];
    if (state === null || state === undefined) {
        return;
    }

    try {
        var server = c.getServer();
        if (server === null || server === undefined) {
            stopManaRegenLoop(playerName);
            return;
        }

        var mcServer = server.getMinecraftServer();
        if (mcServer === null || mcServer === undefined) {
            stopManaRegenLoop(playerName);
            return;
        }

        mcServer.addScheduledTask(function () {
            applyManaRegenOnMainThread(server, playerName);
        });
    } catch (ex) {
        stopManaRegenLoop(playerName);
    }
}
```
