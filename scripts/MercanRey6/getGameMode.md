# MercanRey6.js — getGameMode() (satır 162)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function getGameMode(entity)
{
    if (entity == null || !entity.isPlayer())
    {
        return -1;
    }

    try { return Number(entity.getGameMode()); } catch (e) {}

    return -1;
}
```
