# IScriptEntityItem.getPickupDelay

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getPickupDelay()
```

Eşyanın alınabilmesine kalan tick sayısını döndürür.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond_hoe");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
    c.getSubject().send("You can pick up this item in " + entityItem.getPickupDelay() + " ticks.");
}
```
