# cekim_kuyusu.js — pullEntity() (satır 214)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function pullEntity(entity, cx, cy, cz)
{
    var pos = entity.getPosition();

    var dx = cx - pos.x;
    var dy = cy - pos.y;
    var dz = cz - pos.z;

    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist < 0.0001)
    {
        return 0;
    }

    var factor = PULL_SPEED / dist;

    try
    {
        entity.setMotion(dx * factor, dy * factor, dz * factor);
    }
    catch (e)
    {
        try
        {
            var step = Math.min(PULL_SPEED, dist);
            var ratio = step / dist;

            entity.setPosition(pos.x + dx * ratio, pos.y + dy * ratio, pos.z + dz * ratio);
        }
        catch (e2) {}
    }

    return dist;
}
```
