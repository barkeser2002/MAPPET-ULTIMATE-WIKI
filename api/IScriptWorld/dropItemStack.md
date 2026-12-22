# IScriptWorld.dropItemStack

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntityItem dropItemStack(IScriptItemStack stack, double x, double y, double z)
IScriptEntityItem dropItemStack(IScriptItemStack stack, double x, double y, double z, double mx, double my, double mz)
```

Verilen noktaya eşya düşürür ve düşen varlığı ([IScriptEntityItem](../IScriptEntityItem/index.md)) döndürür; yığın boşsa `null`. `mx`, `my`, `mz` başlangıç hızıdır.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();

    // Yukarı fırlayan ödül
    c.getWorld().dropItemStack(mappet.createItem("minecraft:emerald", 5), pos.x, pos.y + 1, pos.z, 0, 0.5, 0);
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
