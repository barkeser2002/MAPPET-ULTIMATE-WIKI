# MercanRey2.js — getTarget() (satır 310)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function getTarget(c, player)
{
    var object = c.getObject();

    if (object != null && object.isLivingBase() && !object.isSame(player))
    {
        return object;
    }

    var result = player.rayTrace(RANGE);

    if (result != null && result.isEntity())
    {
        var entity = result.getEntity();

        if (entity != null && entity.isLivingBase() && !entity.isSame(player))
        {
            return entity;
        }
    }

    return null;
}
```
