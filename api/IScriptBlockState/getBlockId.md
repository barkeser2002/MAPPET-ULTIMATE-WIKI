# IScriptBlockState.getBlockId

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getBlockId()
```

Blok kimliğini döndürür: `minecraft:stone` gibi. Karşılaştırmadan önce `String(...)` ile sar.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTraceBlock(8);

    if (!ray.isBlock()) return;

    var b = ray.getBlock();
    var kimlik = String(c.getWorld().getBlock(b.x, b.y, b.z).getBlockId());

    if (kimlik === "minecraft:bedrock") c.getSubject().send("Bunu kıramazsın.");
}
```
