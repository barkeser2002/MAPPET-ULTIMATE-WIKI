# skull.js — scanEntities() (satır 303)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function scanEntities(world, x, y, z, range)
{
    var r = Math.min(range, 45);

    return world.getEntities(x - r, y - r, z - r, x + r, y + r, z + r);
}
```
