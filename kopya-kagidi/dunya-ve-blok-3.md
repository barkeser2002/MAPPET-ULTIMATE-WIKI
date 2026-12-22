# Kopya kâğıdı: Dünya ve blok

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](dunya-ve-blok-2.md) · [sonraki](dunya-ve-blok-4.md)

## Varlık, eşya, ses, zaman

| Çağrı | Not |
| --- | --- |
| `dunya.getEntities(x, y, z, yaricap)` | Java listesi. Yarıçap en çok 50. |
| `dunya.getEntities(x1, y1, z1, x2, y2, z2)` | Kutu; her kenar en çok 100. Sona `true` eklenirse sınır kalkar. |
| `dunya.spawnEntity("minecraft:zombie", x, y, z)` | Doğan varlığı verir. Sona NBT eklenebilir. |
| `dunya.dropItemStack(esya, x, y, z)` | Yere eşya bırakır. |
| `dunya.explode(x, y, z, guc, ates, kir)` | Patlama; son iki değer `true` ya da `false`. TNT'nin gücü 4. |
| `dunya.spawnParticles(tur, true, x, y, z, n, dx, dy, dz, hiz)` | Parçacık; tür `mappet.getParticleType("flame")`. |
| `dunya.playSound("minecraft:block.anvil.land", x, y, z, 1, 1)` | Ses düzeyi ve perde sonda. |
| `dunya.getTime()`, `dunya.setTime(1000)` | Gün saati, gün 24000 tick. |
| `dunya.getTotalTime()` | Dünyanın toplam tick'i; `/time` ile değişmez. |
| `dunya.isRaining()`, `dunya.setRaining(false)` | Yağmur. |
| `dunya.setGameRule("keepInventory", true)` | Oyun kuralı. |
| `dunya.getDimensionId()` | 0, -1 ya da 1. |

## Sessiz sınırlar

- `getEntities` sınırı aşınca hata değil **boş liste** verir: [hata avı H23](../calismalar/hata-avi/buyuk-yaricap.md).
- Yüklü olmayan bölgede `setBlock` hiçbir şey yapmaz, `getBlock` hava der. İkisi de hata vermez.
- `fill` tek tick'te çalışır. Birkaç bin bloktan büyük işi böl: [çalışma İ7](../calismalar/ileri/is-kuyrugu.md).
