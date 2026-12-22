# IScriptFactory.createItem

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack createItem(INBTCompound compound)
IScriptItemStack createItem(String itemId)
IScriptItemStack createItem(String itemId, int count)
IScriptItemStack createItem(String itemId, int count, int meta)
```

Eşya kimliğinden ya da NBT'den eşya yığını oluşturur.

- `itemId`: `"minecraft:diamond_sword"` gibi kimlik
- `count`: adet (yoksa 1)
- `meta`: hasar ya da alt tür değeri (yoksa 0)
- `compound`: `{id:..., Count:..., Damage:..., tag:{...}}` yapısındaki NBT

Kimlik yanlışsa boş yığın döner; `isEmpty()` ile denetle.

## Örnek

```javascript
function main(c)
{
    var yun = mappet.createItem("minecraft:wool", 16, 14); // kırmızı yün

    yun.setDisplayName("§cKırmızı Yün");
    c.getSubject().giveItem(yun);
}
```

Ayrıca bak: [Eşya oluşturma](../../rehberler/envanter/esya-olusturma.md) · [IScriptItemStack](../IScriptItemStack/index.md) · [INBTCompound](../INBTCompound/index.md)
