# IScriptTileEntity — giriş

[← IScriptTileEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Verisi olan bloklar: sandık, tabela, komut bloğu, Blockbuster model bloğu, Mappet bölge bloğu.

Nasıl alınır: `world.getTileEntity(x, y, z)`

```javascript
function main(c)
{
    var te = c.getWorld().getTileEntity(371, 4, -100);

    if (te.getId() === "mappet:region")
    {
        var data = te.getData();

        // Replace on enter trigger of the tile entity to /toggledownfall
        data.getCompound("Region").setNBT("OnEnter", '{Blocks:[{Command:"/toggledownfall",Type:"command"}]}');
        te.setData(data);
    }
}
```
