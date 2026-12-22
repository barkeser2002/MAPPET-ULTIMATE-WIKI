# IScriptTileEntity.getId

[← IScriptTileEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getId()
```

Tile entity türünün kimliğini döndürür: `minecraft:chest`, `mappet:region` gibi.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var BlockTileEntity = c.getWorld().getTileEntity(-218, 101, 199)

    c.send(BlockTileEntity.getId())
}
```
