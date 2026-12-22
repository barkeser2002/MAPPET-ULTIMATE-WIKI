# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](blok-ekranlari-6.md) · [sonraki](blok-ekranlari-8.md)

- Yeni boyutun sayısal kimliği (Boyut kimliği) `findNextDimensionId()` ile verilir: 7'den başlar, kayıtlı boyutları ve `-1`, `0`, `1` değerlerini atlar.
- Ön ayar (preset) işlemleri de panelde: klonla, dışa aktar, içe aktar, uygula (`cloneSettings`, `exportPreset`, `importPreset`, `applyPreset`).
- `ShownChildren<T>` (saf Java, McLib'e bağlı değil): bir kolonun gösterilen çocuklarını tutar. `update(Predicate)` yalnızca gösterilen çocuklar değiştiyse yeni listeyi döndürür, değişmediyse `null`. Panel bunu `showIn` / `relayoutForm` / `refill` ile kullanır: McLib kolonu gizli çocukların yerini boş bırakır, bu yüzden yalnızca görünenler kolona konur.

## Ayarlar ve komutlar

| Anahtar (kategori.anahtar) | Tür | Varsayılan | Aralık | Taraf | Ne yapar |
|---|---|---|---|---|---|
| `gui.new_look` | boolean | `true` | - | İstemci | Yeni görünüm (Stil A). Kapalıysa eski ekranlar. Ekran açılırken okunur. |
| `optimizations.expression_cache` | boolean | `true` | - | Sunucu | Koşul modeli ifadelerini ortak önbellekte tutar. |
| `optimizations.condition_model_expr_cache` | boolean | `true` | - | Sunucu | `expression_cache` kapalıyken koşul modeli ifadelerini blok başına derler. |
| `optimizations.condition_model_skip_unchanged` | boolean | `true` | - | Sunucu | Morph değişmediyse paket göndermez (60 tick'te bir hariç). |
| `optimizations.condition_model_watchers_only` | boolean | `true` | - | Sunucu | Bloğun chunk'ını izlemeyen oyuncular için koşul değerlendirmez. |
| `profiler.slow_call_ms` | int | `50` | 0 - 60000 | Sunucu | `/mp profile` yavaş çağrı eşiği (ms). |
