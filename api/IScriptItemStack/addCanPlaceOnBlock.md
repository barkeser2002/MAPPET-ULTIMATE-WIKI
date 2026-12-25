# IScriptItemStack.addCanPlaceOnBlock

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addCanPlaceOnBlock(String block)
```

Macera kipinde bu eşyanın üstüne konabileceği bir blok ekler.

**Not:** Mappet 1.3.21'den eski sürümlerde eşyada hiç NBT yoksa hata oluşur; orada önce `setData(mappet.createCompound())` ile boş veri ver.

## Örnek

```javascript
function main(c)
{
    var mesale = mappet.createItem("minecraft:torch", 16);

    mesale.addCanPlaceOnBlock("minecraft:stonebrick");
    c.getSubject().giveItem(mesale);
}
```
