# MercanRey4.js — getGameMode() (satır 133)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

```javascript
function getGameMode(entity)
{
    if (!entity.isPlayer())
    {
        return -1;
    }

    try { return Number(entity.getGameMode()); } catch (e) {}

    return -1;
}
```
