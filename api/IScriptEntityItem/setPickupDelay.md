# IScriptEntityItem.setPickupDelay

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setPickupDelay(int delay)
```

Alınma gecikmesini tick olarak ayarlar.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var odul = c.getWorld().dropItemStack(mappet.createItem("minecraft:diamond"), pos.x, pos.y + 3, pos.z);

    if (odul) odul.setPickupDelay(60); // 3 saniye alınamaz
}
```
