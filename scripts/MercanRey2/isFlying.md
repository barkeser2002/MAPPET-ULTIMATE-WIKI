# MercanRey2.js — isFlying() (satır 411)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function isFlying(entity)
{
    if (!entity.isPlayer())
    {
        return false;
    }

    try { return entity.isFlying(); } catch (e) {}

    return false;
}
```
