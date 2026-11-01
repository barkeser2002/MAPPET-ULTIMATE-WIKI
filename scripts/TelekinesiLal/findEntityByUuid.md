# TelekinesiLal.js — findEntityByUuid() (satır 598)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function findEntityByUuid(c, uuid) {
    if (!uuid) return null;

    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        if (uuidOf(players[i]) === String(uuid)) return players[i];
    }

    return null;
}
```
