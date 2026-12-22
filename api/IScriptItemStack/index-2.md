# IScriptItemStack

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](index.md) · [sonraki](index-3.md)

## Ad ve açıklama

- [`getDisplayName`](getDisplayName.md): Görünen adı döndürür; özel ad yoksa eşyanın olağan adı gelir
- [`setDisplayName`](setDisplayName.md): Görünen adı değiştirir
- [`addLore`](addLore.md): Eşya açıklamasının sonuna satır ekler
- [`getLore`](getLore.md): Verilen sıradaki açıklama satırını döndürür (0 ilk satır)
- [`getLoreList`](getLoreList.md): Bütün açıklama satırlarını liste olarak döndürür
- [`setLore`](setLore.md): Var olan açıklama satırını değiştirir
- [`clearLore`](clearLore.md): Tek bir açıklama satırını siler
- [`clearAllLores`](clearAllLores.md): Bütün açıklama satırlarını siler

## NBT

- [`hasData`](hasData.md): Eşyanın NBT verisi var mı, söyler
- [`getData`](getData.md): Eşyanın NBT bileşiğini döndürür
- [`setData`](setData.md): Eşyanın NBT bileşiğini değiştirir
- [`serialize`](serialize.md): Yığının tamamını (kimlik, adet, meta, NBT) tek bileşik olarak döndürür

## Büyü, onarım ve dayanıklılık

- [`clearAllEnchantments`](clearAllEnchantments.md): Eşyanın bütün büyülerini siler
- [`isUnbreakable`](isUnbreakable.md): Eşya kırılmaz mı, söyler
- [`setUnbreakable`](setUnbreakable.md): Eşyayı kırılmaz yapar ya da bu özelliği kaldırır
- [`getRepairCost`](getRepairCost.md): Örste onarım için gereken ek seviye maliyetini döndürür
- [`setRepairCost`](setRepairCost.md): Örste onarım için gereken ek seviye maliyetini ayarlar
