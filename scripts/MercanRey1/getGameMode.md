# MercanRey1.js — getGameMode() (satır 367)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function getGameMode(entity)
{
    if (!entity.isPlayer())
    {
        return -1;
    }

    try
    {
        return Number(entity.getGameMode());
    }
    catch (e)
    {}

    return -1;
}
```
