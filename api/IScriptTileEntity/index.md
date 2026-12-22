# IScriptTileEntity

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Verisi olan bloklar: sandık, tabela, komut bloğu, Blockbuster model bloğu, Mappet bölge bloğu.

- Nasıl alınır: `world.getTileEntity(x, y, z)`
- [Tam örnek](_giris.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptTileEntity.txt](../../ai/api/IScriptTileEntity.txt)

## Veri

- [`getId`](getId.md): Tile entity türünün kimliğini döndürür: `minecraft:chest`, `mappet:region` gibi
- [`getData`](getData.md): Tile entity verisinin **kopyasını** döndürür
- [`setData`](setData.md): Tile entity verisinin üstüne yazar
- [`getTileData`](getTileData.md): Forge'un serbest veri bileşiğini döndürür
- [`isInvalid`](isInvalid.md): Tile entity artık geçersiz mi (blok kırılmış ya da değiştirilmiş), söyler
- [`getMinecraftTileEntity`](getMinecraftTileEntity.md): Ham Minecraft tile entity nesnesini döndürür
