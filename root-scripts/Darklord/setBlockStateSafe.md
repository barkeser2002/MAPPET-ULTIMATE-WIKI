# Darklord.js — setBlockStateSafe() (satır 1642)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setBlockStateSafe(world, x, y, z, id, meta)
{
    try
    {
        world.setBlock(mappet.createBlockState(String(id), Number(meta || 0)), x, y, z);
        return true;
    }
    catch (e1) {}

    return false;
}
```
