# IScriptEntityItem.getLifespan

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getLifespan()
```

Eşyanın ömrünü tick olarak döndürür; olağan değer 6000'dir (5 dakika).

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond_hoe");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
    c.getSubject().send("Item disappear in " + (entityItem.getLifespan() - entityItem.getAge()) + " ticks.");
}
```
