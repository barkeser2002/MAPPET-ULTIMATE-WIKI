# IScriptTileEntity.getData

[← IScriptTileEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getData()
```

Tile entity verisinin **kopyasını** döndürür. Değişikliği uygulamak için `setData` çağır.

## Örnek

```javascript
function main(c)
{
    var te = c.getWorld().getTileEntity(100, 64, 200);

    if (te) c.getSubject().send(te.getData().stringify());
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
