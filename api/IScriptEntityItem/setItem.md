# IScriptEntityItem.setItem

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setItem(IScriptItemStack itemStack)
```

Yerdeki eşyayı başka bir yığınla değiştirir.

## Örnek (özgün Javadoc)

```javascript
// Midas :D
// Turns any item in radius of 3 blocks into golden nuggets.
function main(c)
{
    var pos = c.getSubject().getPosition();
    var entities = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 3);

    for (var i in entities)
    {
        var entity = entities[i];

        if (entity.isItem())
        {
            entity.setItem(mappet.createItem("minecraft:golden_nugget"))
        }
    }
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
