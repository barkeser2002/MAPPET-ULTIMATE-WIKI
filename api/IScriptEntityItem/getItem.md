# IScriptEntityItem.getItem

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getItem()
```

Yerdeki eşya yığınını döndürür.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();

    var entities = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 3);

    for (var i in entities)
    {
        var entity = entities[i];

        if (entity.isItem())
        {
            c.player.send(entity.getItem().getItem().getId());
        }
    }
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
