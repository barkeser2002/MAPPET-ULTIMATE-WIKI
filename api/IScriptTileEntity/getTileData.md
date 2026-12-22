# IScriptTileEntity.getTileData

[← IScriptTileEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getTileData()
```

Forge'un serbest veri bileşiğini döndürür. Dönen nesne canlıdır; yazdığın değer hemen geçerli olur, `setData` gerekmez.

## Örnek

```javascript
function main(c)
{
    var te = c.getWorld().getTileEntity(100, 64, 200);

    if (te) te.getTileData().setString("sahip", c.getSubject().getName());
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
