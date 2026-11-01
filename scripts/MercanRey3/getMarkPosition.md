# MercanRey3.js — getMarkPosition() (satır 51)

[← MercanRey3.js](index.md) · [← Master](../../wiki.md)

```javascript
function getMarkPosition(player)
{
    var result = player.rayTraceBlock(24);

    if (result != null && result.isBlock())
    {
        var hit = result.getHitPosition();

        if (hit != null)
        {
            return {
                x: hit.x,
                y: hit.y + 0.05,
                z: hit.z
            };
        }

        var block = result.getBlock();

        return {
            x: block.x + 0.5,
            y: block.y + 1.05,
            z: block.z + 0.5
        };
    }

    var pos = player.getPosition();

    return {
        x: pos.x,
        y: pos.y,
        z: pos.z
    };
}
```
