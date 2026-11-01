# Test (2).js — sendNearby() (satır 632)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function sendNearby(c, x, y, z, range, text) {
    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        var pos = p.getPosition();
        var dx = pos.x - x, dy = pos.y - y, dz = pos.z - z;
        if (dx * dx + dy * dy + dz * dz <= range * range) {
            p.send(text);
        }
    }
}
```
