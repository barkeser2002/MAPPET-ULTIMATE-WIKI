# IScriptEntity.isItem

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isItem()
```

Varlık yerde duran bir eşya mı, söyler. Öyleyse [IScriptEntityItem](../IScriptEntityItem/index.md) yöntemleri çağrılabilir.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, 8);

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).isItem()) liste.get(i).remove();
    }
}
```
