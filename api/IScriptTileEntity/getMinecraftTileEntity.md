# IScriptTileEntity.getMinecraftTileEntity

[← IScriptTileEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
TileEntity getMinecraftTileEntity()
```

Ham Minecraft tile entity nesnesini döndürür. Yöntem adları karışıktır (SRG).

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var itemInFirstSlot = c.getWorld().getTileEntity(-218, 101, 199).getMinecraftTileEntity().func_70301_a(0)

    c.send(itemInFirstSlot)
}
```
