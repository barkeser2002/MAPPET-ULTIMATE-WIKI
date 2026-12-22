# IScriptEntityItem.setThrower

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setThrower(String thrower)
```

Eşyayı atan oyuncu adını değiştirir.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond_hoe");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
    entityItem.setThrower(c.getSubject().getName());
}
```
