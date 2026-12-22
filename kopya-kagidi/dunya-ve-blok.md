# Kopya kâğıdı: Dünya ve blok

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](dunya-ve-blok-2.md)

`var dunya = c.getWorld();` ([IScriptWorld](../api/IScriptWorld/index.md)). Başka boyut: `c.getServer().getWorld(-1)`; 0 üst dünya, -1 Nether, 1 End. Anlatımı: [blok okuma ve koyma](../rehberler/bloklar/blok-okuma-ve-koyma.md).

## Koordinat

- Blok konumu tam sayıdır, varlık konumu ondalıklı. Çevirirken `Math.floor`: `Math.floor(-3.2)` sonucu `-4`'tür ve doğrudur ([hata avı H11](../calismalar/hata-avi/negatif-koordinat.md)).
- Bloğun ortası `x + 0.5, z + 0.5`. Işınlama ve parçacıkta bunu kullan, yoksa oyuncu blok köşesine gider.
- Oyuncunun bastığı blok: `Math.floor(pos.y) - 1`.
- Yükseklik 0 ile 255 arasıdır.

## Blok çağrıları

| Çağrı | Not |
| --- | --- |
| `mappet.createBlockState("minecraft:wool", 14)` | Koymak ve karşılaştırmak için blok durumu; ikincisi meta. Tanınmayan ad hava verir. |
| `dunya.getBlock(x, y, z)` | Blok durumu. Yüklü olmayan yerde hava. |
| `dunya.setBlock(durum, x, y, z)` | **Önce durum**, sonra konum. |
| `dunya.removeBlock(x, y, z)` | Havaya çevirir. |
| `dunya.fill(durum, x1, y1, z1, x2, y2, z2)` | Kutuyu doldurur; köşe sırası önemsiz. |
| `dunya.replaceBlocks(eski, yeni, k1, k2)` | Yalnızca `eski` olanları değiştirir. Köşeler `mappet.vector3(x, y, z)`. |
| `dunya.clone(x1, y1, z1, x2, y2, z2, x, y, z)` | Kutuyu başka yere kopyalar; havayı atlar. |
| `dunya.hasTileEntity(x, y, z)` | Sandık, tabela gibi verisi olan blok mu. |
| `dunya.getTileEntity(x, y, z)` | O veri; yoksa `null`. `getData()`, `setData(nbt)`. |
| `dunya.getInventory(x, y, z)` | Sandığın envanteri; yoksa `null`. |
| `dunya.isActive(x, y, z)` | Kızıltaş gücü geliyor mu. |
| `dunya.setFallingBlock(x, y, z)` | Bloğu düşen bloğa çevirir. |
