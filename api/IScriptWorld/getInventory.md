# IScriptWorld.getInventory

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptInventory getInventory(int x, int y, int z)
```

Noktadaki bloğun envanterini ([IScriptInventory](../IScriptInventory/index.md)) döndürür; envanterli blok yoksa `null`. Çift sandığın her yarısı ayrı envanterdir.

## Örnek

```javascript
function main(c)
{
    var sandik = c.getWorld().getInventory(100, 64, 200);

    if (sandik) sandik.setStack(0, mappet.createItem("minecraft:diamond", 3));
}
```

Ayrıca bak: [Envanter okuma](../../rehberler/envanter/envanter-okuma.md)
