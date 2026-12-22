# IScriptItemStack.addCanDestroyBlock

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addCanDestroyBlock(String block)
```

Macera kipinde bu eşyayla kırılabilecek blok ekler.

## Örnek

```javascript
function main(c)
{
    var kazma = mappet.createItem("minecraft:iron_pickaxe");

    kazma.addCanDestroyBlock("minecraft:stone");
    c.getSubject().giveItem(kazma);
}
```
