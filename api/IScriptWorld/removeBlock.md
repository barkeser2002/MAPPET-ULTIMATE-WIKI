# IScriptWorld.removeBlock

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void removeBlock(int x, int y, int z)
```

Bloğu havaya çevirir. Bloğun kendisi eşya olarak düşmez, kırılma sesi çıkmaz.

Sandık gibi envanterli bloğun **içindekiler yere düşer**; istemiyorsan önce `world.getInventory(x, y, z).clear()` çağır.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTraceBlock(8);

    if (ray.isBlock())
    {
        var b = ray.getBlock();
        c.getWorld().removeBlock(b.x, b.y, b.z);
    }
}
```
