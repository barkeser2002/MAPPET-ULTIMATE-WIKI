# TelekinesiLal.js — findPlayer() (satır 583)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function findPlayer(c, name) {
    try {
        var direct = c.getServer().getPlayer(name);
        if (direct) return direct;
    } catch (e1) {}

    var players = getPlayers(c);
    var needle = lower(name);
    for (var i = 0; i < players.length; i++) {
        if (lower(players[i].getName()) === needle) return players[i];
    }

    return null;
}
```
