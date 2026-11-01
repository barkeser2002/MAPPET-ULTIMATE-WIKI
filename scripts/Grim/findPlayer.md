# Grim.js — findPlayer() (satır 673)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function findPlayer(c, name) {
    name = lower(trim(String(name || "")));
    if (name.length === 0) return null;

    var direct = null;
    try { direct = c.getServer().getPlayer(name); } catch (e1) {}
    if (direct) return direct;

    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        if (lower(players[i].getName()) === name) return players[i];
    }
    return null;
}
```
