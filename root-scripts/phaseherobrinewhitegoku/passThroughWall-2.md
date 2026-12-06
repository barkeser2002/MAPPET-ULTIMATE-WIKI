# phaseherobrinewhitegoku.js — passThroughWall() (satır 177)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](passThroughWall.md)

```javascript
        var x = dx * distance;
        var z = dz * distance;
        var result = clearance(x, 0, z);

        if (result < 0) {
            end = distance - STEP;
            break;
        }

        if (result === 0) {
            if (wall < 0) wall = distance;
        } else if (wall >= 0) {
            teleport(x, 0, z);
            return;
        } else if (distance >= WALL_REACH) {
            return;
        }
    }

    if (wall < 0) return;

    var alternatives = [
        [0.5, 0], [-0.5, 0],
        [0, 1], [0, -1],
        [0.5, 1], [-0.5, 1],
        [0.5, -1], [-0.5, -1]
    ];

    for (var d = wall + 0.75; d <= end; d += STEP) {
        for (var i = 0; i < alternatives.length; i++) {
            var side = alternatives[i][0];
            var y = alternatives[i][1];
            var offX = dx * d - dz * side;
            var offZ = dz * d + dx * side;

            if (clearance(offX, y, offZ) === 1) {
                teleport(offX, y, offZ);
                return;
            }
        }
    }

    player.sendActionBar("§cPhase menzilinde yeterli boşluk yok.");
}
```
