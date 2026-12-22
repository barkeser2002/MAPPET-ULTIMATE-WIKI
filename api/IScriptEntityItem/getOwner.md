# IScriptEntityItem.getOwner

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getOwner()
```

Eşyayı alabilecek tek oyuncunun adını döndürür; herkes alabiliyorsa `null` gelir.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond_hoe");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
    c.getSubject().send(entityItem.getOwner());
}
```
