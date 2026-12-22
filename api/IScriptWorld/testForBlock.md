# IScriptWorld.testForBlock

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean testForBlock(int x, int y, int z, String blockId, int meta)
```

Noktadaki blok verilen kimlik ve meta ile aynı mı, söyler. Blok kimliği geçerli olmalıdır.

Yalnızca tek özellikli bloklarda (yün, taş, tahta) güvenilirdir; yön ya da eksen taşıyan bloklarda (kütük, sandık, merdiven) meta yanlış eşleşir. Onlarda `world.getBlock(x, y, z).isSame(mappet.createBlockState(kimlik, meta))` kullan.

## Örnek

```javascript
function main(c)
{
    if (c.getWorld().testForBlock(100, 64, 200, "minecraft:gold_block", 0)) c.getSubject().send("Altın yerinde.");
}
```
