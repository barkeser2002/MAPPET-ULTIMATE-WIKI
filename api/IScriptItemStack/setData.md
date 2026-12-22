# IScriptItemStack.setData

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setData(INBTCompound tag)
```

Eşyanın NBT bileşiğini değiştirir. Ad, büyü ve açıklama da bu bileşiktedir; baştan yazmak onları siler. Önce `getData` ile al, sonra değiştir.

## Örnek

```javascript
function main(c)
{
    var kilic = mappet.createItem("minecraft:iron_sword");

    kilic.setData(mappet.createCompound('{ench:[{id:16s,lvl:5s}],guc:3}'));
    c.getSubject().giveItem(kilic);
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
