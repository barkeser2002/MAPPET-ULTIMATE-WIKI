# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](ses-hazirlama-3.md) · [sonraki](ses-hazirlama-5.md)

| Reason | Anlamı | Örnek ayrıntı metni | Kaynak |
|---|---|---|---|
| `HTTP_ERROR` | Sunucu HTTP hatası döndü | `HTTP <kod>`, `HTTP <kod> without a Location header` | `AudioDownloader` |
| `TRUNCATED` | Bağlantı yarıda kesildi | `connection lost after <n> bytes: ...`, `<alınan> of <beklenen> bytes received` | `AudioDownloader` |
| `TOO_MANY_REDIRECTS` | Yönlendirme sınırı aşıldı | `more than <MAX_REDIRECTS> redirects` | `AudioDownloader` |

Sebebi olmayan hatalarda metin, IOException mesajı ya da Java'nın `toString()` çıktısıdır.
