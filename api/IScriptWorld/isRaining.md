# IScriptWorld.isRaining

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isRaining()
```

Yağmur yağıyor mu, söyler.

## Örnek (özgün Javadoc)

```javascript
var world = c.getWorld();
var pos = c.getSubject().getPosition();

// If it's raining in the world, then drop a diamond
// If not, then drop a dirt block
if (world.isRaining())
{
    world.dropItemStack(mappet.createItem("minecraft:diamond"), pos.x, pos.y + 3, pos.z);
}
else
{
    world.dropItemStack(mappet.createItem("minecraft:dirt"), pos.x, pos.y + 3, pos.z);
}
```
