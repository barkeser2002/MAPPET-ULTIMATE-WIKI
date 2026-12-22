# Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](toplu-blok-3.md) · [sonraki](toplu-blok-5.md)

Kontrol akışı (`ScriptWorld.checkVolume`):

1. `force == true` ise kontrol yapılmaz. Metot normal çalışır.
2. Hacim `limit`i aşmıyorsa (ya da `limit == 0`) metot normal çalışır.
3. Aşıyorsa:
   - `max_fill_volume_enforce` kapalıysa: uyarı loglanır ve metot yine de **tamamen çalışır**.
   - `max_fill_volume_enforce` açıksa: `IllegalStateException` fırlatılır. Metot hiç blok değiştirmeden biter, yani kısmi yazma olmaz.

Hata ve log metni (örnek biçim):

```
[Mappet] <script-dosyası>:<satır>: fill covers 10342656 blocks, more than scripts.max_fill_volume (1000000). Pass true as the last argument if that is intended.
```

- `fillTileEntities` ve `replaceBlocks` için "covers" kısmındaki ad sırasıyla `fillTileEntities` ve `replaceBlocks` olur.
- Betik konumu (dosya:satır) yalnızca bulunabilirse eklenir.
