# IScriptWorld.hasInventory

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasInventory(int x, int y, int z)
```

Noktada sandık, fırın, huni gibi envanterli bir blok var mı, söyler.

## Örnek (özgün Javadoc)

```javascript
var world = c.getWorld();

if (world.hasInventory(214, 4, 512))
{
    var inventory = world.getInventory(214, 4, 512);

    inventory.setStack(0, mappet.createItem("minecraft:diamond_hoe"));
    c.send("There is a surprise for you in chest at (214, 4, 512) :)");
}
else
{
    c.send("There is no chest at (214, 4, 512)...");
}
```
