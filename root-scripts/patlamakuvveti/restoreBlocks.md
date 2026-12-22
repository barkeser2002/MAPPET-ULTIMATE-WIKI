# patlamakuvveti.js — restoreBlocks() (satır 167)

[← patlamakuvveti.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreBlocks(c)
{
    var world = c.getWorld();
    var savedBlocks = c.getValue("clapBlocks");

    if (!savedBlocks)
    {
        return;
    }

    for (var i = 0; i < savedBlocks.length; i++)
    {
        var b = savedBlocks[i];
        var state = mappet.createBlockState(b.id, b.meta);

        world.setBlock(state, b.x, b.y, b.z);
    }

    c.send("§aBloklar eski haline döndü.");
}
```
