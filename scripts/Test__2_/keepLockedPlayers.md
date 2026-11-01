# Test (2).js — keepLockedPlayers() (satır 453)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function keepLockedPlayers(c, s) {
    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        var loc = s.locked[uuidOf(p)];
        if (!loc) continue;
        if (getDim(p) !== loc.dim) continue;

        lockPosition(p, loc.x, loc.y, loc.z);
        var pos = p.getPosition();
        var dx = pos.x - loc.x;
        var dy = pos.y - loc.y;
        var dz = pos.z - loc.z;
        if (dx * dx + dy * dy + dz * dz > 0.05) {
            p.setPosition(loc.x, loc.y, loc.z);
        }
    }
}
```
