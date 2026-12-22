# KezarAda.js — playAtEntity() (satır 647)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function playAtEntity(entity, sound, volume, pitch)
{
    try
    {
        var world = entity.getWorld();
        var pos = getPos(entity);
        if (world && typeof world.playSound === "function")
        {
            world.playSound(sound, pos.x, pos.y, pos.z, volume, pitch);
            return true;
        }
    }
    catch (e1) {}

    try
    {
        if (typeof entity.playSound === "function")
        {
            entity.playSound(sound, volume, pitch);
            return true;
        }
    }
    catch (e2) {}

    return false;
}
```
