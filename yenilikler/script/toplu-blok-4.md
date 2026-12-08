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

## Sınırlar ve dikkat edilecekler

- **Uyarı sıklığı:** Uyarı en fazla 10 saniyede bir loglanır. Bu sınır **tüm sunucu genelinde tek bir zaman damgasıdır** (`static lastVolumeWarning`), script başına değildir. Aynı 10 saniye içinde başka büyük bir çağrı sessiz kalır.
- **Enforce açıkken:** Büyük çağrı script hatası verir. Hata, script'in normal hata akışına girer; ayrıca `scripts.disable_after_errors` ayarı etkilenebilir (doğrulanmadı).
- **force bilinçli kullanılmalı:** `true` yalnızca alan gerçekten o kadar büyükse verilmeli. Bir döngü içinde `true` ile büyük kutu doldurmak sunucu tick'ini uzatır.
- **Yarıçaplı replaceBlocks:** Interface'te yoktur; sınıfta kendi hacim hesabı (`minX..maxX` kutusu) vardır.
- **Chunk yüklü değilse:** `replaceBlocks` yüklü olmayan chunk'lardaki blokları atlar. Hacim kontrolü yine tüm kutu için yapılır.
