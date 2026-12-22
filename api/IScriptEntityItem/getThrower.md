# IScriptEntityItem.getThrower

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getThrower()
```

Eşyayı atan oyuncunun adını döndürür; `world.dropItemStack` ile oluşturulan eşyada `null` gelir. `varlik.dropItem(...)` atan olarak varlığın adını (NPC'de NPC kimliğini) yazar.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond_hoe");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
    c.getSubject().send(entityItem.getThrower());
}
```
