# IScriptEntityItem.setDefaultPickupDelay

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setDefaultPickupDelay()
```

Alınma gecikmesini olağan değerine (10 tick) döndürür.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var esya = c.getWorld().dropItemStack(mappet.createItem("minecraft:apple"), pos.x, pos.y, pos.z);

    if (esya) esya.setDefaultPickupDelay();
}
```
