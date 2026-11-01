# MercanRey6.js — isFlying() (satır 174)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function isFlying(entity)
{
    if (entity == null || !entity.isPlayer())
    {
        return false;
    }

    try { return entity.isFlying(); } catch (e) {}

    return false;
}
```
