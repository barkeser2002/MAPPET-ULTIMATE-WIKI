# Çalışma B6: Baktığın bloğu söyle

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](baktigin-blok.md)

## Neden böyle

- Işın sonucu üç durumdan biridir: bloğa çarptı, varlığa çarptı ya da ıskaladı. `rayTraceBlock` varlıkları saymadığı için burada yalnızca ilk ve son durum olur.
- `getBlock()` bir vektördür; `x`, `y`, `z` alanları ondalık sayıdır. `Math.floor` hem mesajı temiz yapar hem de `getBlock(x, y, z)` çağrısına tam sayı verir.
- Oyuncunun konumu ayaklarının olduğu yerdir. Göz hizası için `getEyeHeight()` eklenir; sabit 1.62 yazarsan eğilen oyuncuda sonuç kayar.
- `toFixed(1)` sayıyı tek ondalık basamakla dizgiye çevirir.

## Kendini sına

1. Bloğun meta değerini de yaz (`blok.getMeta()`); renkli yün ve farklı tahtalar bununla ayrılır.
2. Bakılan bloğun üstü boşsa (`isAir()`) oraya bir meşale koy: `c.getWorld().setBlock(mappet.createBlockState("minecraft:torch", 5), x, y + 1, z)`.
3. `rayTraceBlock` yerine `rayTrace` kullan ve bir varlığa bakılıyorsa adını yaz (`isEntity()`, `getEntity()`).
4. Scripti bir eşyanın `InteractWithBlock` tetikleyicisine bağla; bu kez koordinatı ışınla değil `c.getValue("x")` ile al, bkz. [tetikleyici değerleri](../../rehberler/esya-tetikleyici/tetikleyici-degerleri.md).
