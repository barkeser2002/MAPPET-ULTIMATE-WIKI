# eldrixkilik.js — getOnlinePlayers() (satır 411)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function getOnlinePlayers(c) {
    var result = [];
    var server = c.getServer();

    if (server === null || server === undefined) {
        return result;
    }

    try {
        var players = server.getAllPlayers();
        if (players !== null && players !== undefined) {
            for (var i = 0; i < players.size(); i++) {
                var pl = players.get(i);
                if (pl !== null && pl !== undefined) {
                    result.push(pl);
                }
            }
        }
    } catch (apiEx) {
        result = [];
    }

    if (result.length === 0) {
        try {
            var mcServer = server.getMinecraftServer();
            var rawList = mcServer.getPlayerList().getPlayers();
            for each (var raw in rawList) {
                var wrapped = mappet.getMappetEntity(raw);
                if (wrapped !== null && wrapped !== undefined) {
                    result.push(wrapped);
                }
            }
        } catch (fallbackEx) {
        }
    }

    return result;
}
```
