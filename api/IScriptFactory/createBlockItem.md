# IScriptFactory.createBlockItem

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack createBlockItem(String blockId)
IScriptItemStack createBlockItem(String blockId, int count)
IScriptItemStack createBlockItem(String blockId, int count, int meta)
```

Blok kimliğinden eşya yığını oluşturur. Kimlik yalnızca üç parametreli biçimde blok kaydında aranır; bir ve iki parametreli biçim `createItem` ile aynıdır.

## Örnek

```javascript
function main(c)
{
    var tas = mappet.createBlockItem("minecraft:stone", 64, 5); // andezit

    c.getSubject().giveItem(tas);
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
