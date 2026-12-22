# IScriptRayTrace — giriş

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Işın izlemenin sonucu: bloğa mı, varlığa mı çarptı, yoksa boşa mı gitti.

Nasıl alınır: `varlik.rayTrace(mesafe)`, `varlik.rayTraceBlock(mesafe)`, `world.rayTrace(...)`

```javascript
function main(c)
{
    var result = c.getSubject().rayTrace(32);

    if (result.isBlock())
    {
        // Ray hit a block, so we'll change the block to diamond block
        var pos = result.getBlock();

        c.getWorld().setBlock(mappet.createBlockState("minecraft:diamond_block", 0), pos.x, pos.y, pos.z);
    }
    else if (result.isEntity())
    {
        // Ray hit an entity, so we'll throw it in the air
        result.getEntity().setMotion(0, 1, 0);
    }
    else // if (result.isMissed())
    {
        c.send("Good luck next time!");
    }
}
```
