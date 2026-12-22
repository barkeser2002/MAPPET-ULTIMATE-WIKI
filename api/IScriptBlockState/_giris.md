# IScriptBlockState — giriş

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Blok durumu: blok kimliği ve meta değeri. Dünyaya koymak ya da karşılaştırmak için kullanılır.

Nasıl alınır: `world.getBlock(x, y, z)`, `mappet.createBlockState("minecraft:stone", 0)`

```javascript
var andesite = mappet.createBlockState("minecraft:stone", 5);

function main(c)
{
    if (c.getWorld().getBlock(214, 3, 511).isSame(andesite))
    {
        c.getSubject().send("Block at (214, 3, 511) is indeed andesite!");
    }
}
```
