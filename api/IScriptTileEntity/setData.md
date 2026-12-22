# IScriptTileEntity.setData

[← IScriptTileEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setData(INBTCompound compound)
```

Tile entity verisinin üstüne yazar. Yanlış veri bloğu bozabilir; önce `getData` ile al ve yalnızca gereken alanı değiştir.

Oyuncular eski görünümü görmeye devam eder; yenilemek için bloğu `removeBlock` ile kaldırıp `setTileEntity` ile geri koy. Sandıkta bu, içindekileri yere düşürür.

## Örnek

```javascript
function main(c)
{
    var w = c.getWorld();
    var te = w.getTileEntity(100, 64, 200);

    if (!te || String(te.getId()) !== "minecraft:sign") return;

    var blok = w.getBlock(100, 64, 200);
    var veri = te.getData();

    veri.setString("Text1", '{"text":"Kapalı"}');
    te.setData(veri);

    // Oyuncular yeni yazıyı görsün
    w.removeBlock(100, 64, 200);
    w.setTileEntity(100, 64, 200, blok, veri);
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
