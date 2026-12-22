# IScriptEntity.setChestplate

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setChestplate(IScriptItemStack itemStack)
```

Göğüslük yuvasına eşya koyar; oradaki eşya silinir.

Boşaltmak için `null` değil `mappet.createItem("minecraft:air")` ver. Aynı yığını başka yerde de kullanacaksan `esya.copy()` ver.

## Örnek (özgün Javadoc)

```javascript
var item = mappet.createItemNBT(mappet.createCompound("{id:\"minecraft:diamond_chestplate\",Count:1b,tag:{ench:[{id:0,lvl:4}],RepairCost:1},Damage:0s}"));
c.getSubject().setChestplate(item)
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
