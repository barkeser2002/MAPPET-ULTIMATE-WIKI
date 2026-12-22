# KezarAda.js — getPos() (satır 819)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPos(entity)
{
    try
    {
        var p = entity.getPosition();
        return { x: Number(p.x), y: Number(p.y), z: Number(p.z) };
    }
    catch (e1) {}

    return { x: 0, y: 0, z: 0 };
}
```
