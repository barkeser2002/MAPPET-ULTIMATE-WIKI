# IScriptEntityItem.canPickup

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean canPickup()
```

Eşya şu anda alınabilir mi, söyler.

## Örnek (özgün Javadoc)

```javascript
// Item magnet :D
function main(c)
{
    var player = c.getSubject();
    var pos = player.getPosition();
    var entities = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 10);

    for (var i in entities)
    {
        var entity = entities[i];

        if (entity.isItem() && entity.canPickup())
        {
            player.giveItem(entity.getItem());
            entity.remove(); // despawn
        }
    }
}
```
