# IScriptBlockState.hasCollision

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasCollision(IScriptWorld world, int x, int y, int z)
```

Bloğun çarpışma kutusu var mı, yani içinden geçilemez mi, söyler. Uzun ot ve meşale `false` verir. Kutu konuma göre değişebildiği için dünya ve koordinat ister.

## Örnek

```javascript
function main(c)
{
    var w = c.getWorld();

    if (!w.getBlock(100, 65, 200).hasCollision(w, 100, 65, 200)) c.getSubject().setPosition(100.5, 65, 200.5);
}
```

Ayrıca bak: [IScriptWorld](../IScriptWorld/index.md)
