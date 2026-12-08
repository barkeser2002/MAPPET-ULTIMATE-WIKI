# Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](toplu-blok-4.md)

- **Kutu hacmi ile iterasyon:** Hacim ve döngü aynı sınırları (`(int) Math.min`, `Math.max`) kullanır. Ayrıca `getEntities(..., ignoreVolumeLimit)` farklı bir sınırdır (`MAX_VOLUME = 100`) ve bu hacim sınırıyla karıştırılmamalıdır.
