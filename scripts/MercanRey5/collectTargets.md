# MercanRey5.js — collectTargets() (satır 46)

[← MercanRey5.js](index.md) · [← Master](../../wiki.md)

```javascript
function collectTargets(caster)
{
    var pos = caster.getPosition();
    var entities = caster.getWorld().getEntities(pos.x - RANGE, pos.y - RANGE, pos.z - RANGE, pos.x + RANGE, pos.y + RANGE, pos.z + RANGE);
    var targets = [];

    for (var i = 0; i < entities.size(); i++)
    {
        var entity = entities.get(i);

        if (entity == null || entity.isSame(caster) || !entity.isLivingBase())
        {
            continue;
        }

        if (Math.sqrt(distanceSq(pos, entity.getPosition())) <= RANGE)
        {
            targets.push(entity);
        }
    }

    return targets;
}
```
