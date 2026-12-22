# IScriptItemStack.setUnbreakable

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setUnbreakable(boolean unbreakable)
```

Eşyayı kırılmaz yapar ya da bu özelliği kaldırır. Eşyada hiç NBT yoksa etkisizdir; önce ad ya da veri ver.

## Örnek

```javascript
function main(c)
{
    var kazma = mappet.createItem("minecraft:diamond_pickaxe");

    kazma.setDisplayName("§bSonsuz Kazma"); // NBT oluşturur
    kazma.setUnbreakable(true);
    c.getSubject().giveItem(kazma);
}
```
