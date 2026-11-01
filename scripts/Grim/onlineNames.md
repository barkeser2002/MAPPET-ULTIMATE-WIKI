# Grim.js — onlineNames() (satır 688)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function onlineNames(c) {
    var players = getPlayers(c);
    var names = [];
    for (var i = 0; i < players.length; i++) names.push(players[i].getName());
    return names;
}
```
