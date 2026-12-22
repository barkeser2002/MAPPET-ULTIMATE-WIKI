# cekim_kuyusu.js — getTarget() (satır 186)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
/*
 * Bakılan noktayı bulur: rayTraceBlock ile gerçek blok/doku.
 * Blok yoksa oyuncunun önünde maks. mesafe kadar açar.
 */
function getTarget(world, player)
{
    try
    {
        var ray = player.rayTraceBlock(MAX_TARGET_DISTANCE);

        if (ray && ray.isBlock())
        {
            var hit = ray.getHitPosition();

            if (hit)
            {
                return { x: hit.x, y: hit.y, z: hit.z };
            }
        }
    }
    catch (e) {}

    var look = getLook(player);
    var pos = player.getPosition();

    return {
        x: pos.x + look.x * MAX_TARGET_DISTANCE,
        y: pos.y + 1.62 + look.y * MAX_TARGET_DISTANCE,
        z: pos.z + look.z * MAX_TARGET_DISTANCE
    };
}
```
