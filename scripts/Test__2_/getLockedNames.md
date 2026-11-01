# Test (2).js — getLockedNames() (satır 644)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function getLockedNames(c, s) {
    var out = [];
    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (s.locked[uuidOf(p)]) out.push(p.getName());
    }
    return out;
}
```
