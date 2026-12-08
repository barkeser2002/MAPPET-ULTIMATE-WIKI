# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](blok-ekranlari-5.md) · [sonraki](blok-ekranlari-7.md)

## Ayarlar ve komutlar

| Anahtar (kategori.anahtar) | Tür | Varsayılan | Aralık | Taraf | Ne yapar |
|---|---|---|---|---|---|
| `gui.new_look` | boolean | `true` | - | İstemci | Yeni görünüm (Stil A). Kapalıysa eski ekranlar. Ekran açılırken okunur. |
| `optimizations.expression_cache` | boolean | `true` | - | Sunucu | Koşul modeli ifadelerini ortak önbellekte tutar. |
| `optimizations.condition_model_expr_cache` | boolean | `true` | - | Sunucu | `expression_cache` kapalıyken koşul modeli ifadelerini blok başına derler. |
| `optimizations.condition_model_skip_unchanged` | boolean | `true` | - | Sunucu | Morph değişmediyse paket göndermez (60 tick'te bir hariç). |
| `optimizations.condition_model_watchers_only` | boolean | `true` | - | Sunucu | Bloğun chunk'ını izlemeyen oyuncular için koşul değerlendirmez. |
| `profiler.slow_call_ms` | int | `50` | 0 - 60000 | Sunucu | `/mp profile` yavaş çağrı eşiği (ms). |

Yayıcı ve bölge alanları için sunucu tarafı sınırları:
- Yayıcı: `update` sunucuda en az 1'dir (`Math.max(message.update, 1)`). Yayıcı radius alanı istemcide alt sınırı 0'dır.
- Koşul modeli `frequency`: en az 1 (istemci `limit(1)`, sunucu `Math.max(frequency, 1)`).
