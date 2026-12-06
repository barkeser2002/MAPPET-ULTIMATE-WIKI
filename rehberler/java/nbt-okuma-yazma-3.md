# Rehber: NBT okuma ve yazma

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](nbt-okuma-yazma-2.md)

- NBT'de tür önemlidir. `setInt` ile yazılan değeri `getString` ile okursan boş gelir. Elle yazılan metinde türü son ek belirler: `1b` bayt, `1s` kısa, `1L` uzun, `1.0f` ondalık, `1.0d` çift duyarlıklı.
- `createCompoundFromJS` sayıları türüne kendisi karar vererek çevirir. Oyunun belirli bir tür beklediği alanlarda (bayt, kısa) metinden üretmek daha güvenlidir.
- Olmayan alanı okumak hata vermez, türün boş değerini verir (boş metin, 0, yanlış). Varlığını `has` ile sına.
- Elle NBT ayrıştırmanın (metni parçalayıp okuma) inceliği [SNBT ayrıştırma](../../teknikler/snbt-ayristirma.md) sayfasında.

Kaynak scriptler: `NPCPolat.js`, [`yedekenvanterwhitegoku.js`](../../root-scripts/yedekenvanterwhitegoku/index.md), [`codemanmarketyonetimpaneli.js`](../../root-scripts/codemanmarketyonetimpaneli/index.md), `lokipaket.js`, `hologram2.js`
