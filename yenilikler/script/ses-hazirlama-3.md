# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](ses-hazirlama-2.md) · [sonraki](ses-hazirlama-4.md)

| Metin | Ne zaman | Kaynak |
|---|---|---|
| `the sound system is not running on the server` | Ses hattı kapalı / açılamadı | `ServerAudio.error` |
| `the name is empty or too long` | Ad boş ya da 2048 karakterden uzun | `ServerAudio.clean` |
| `not found: it is not an allowed address, a registered sound, an uploaded sound or a file in the sounds folder` | Ad hiçbir kaynakla eşleşmedi | `ServerAudio.error` |
| `failed` | Hata kaydı var ama metin boş | `ServerAudio.error` |
| `CACHE_LOST: the cached file is missing or was changed, load the sound again` | Hazır olan önbellek dosyası silindi / değişti | `AudioPipeline` (denetim) |

**`AudioRejectedException.Reason` değerleri (hata metninin başında yazılır)**

| Reason | Anlamı | Örnek ayrıntı metni | Kaynak |
|---|---|---|---|
| `UNKNOWN_FORMAT` | MP3, OGG Vorbis ya da WAV değil | `not an MP3, OGG Vorbis or WAV file` | `AudioConverter`, `AudioPipeline` |
| `TOO_LARGE` | Dosya kaynak sınırını aştı | `<bayt> bytes, the limit is <sınır>`; `more than <sınır> bytes` | `AudioConverter`, `AudioDownloader` |
| `TOO_LONG` | Ses süresi sınırı aştı | `longer than <n> seconds` | `AudioConverter` |
| `TIMED_OUT` | Zaman aşımı | `the download took too long`, `the server stopped answering`, `the server stopped sending data`, `conversion took too long` | `AudioDownloader`, `AudioConverter` |
| `CORRUPT` | Bozuk dosya / ses içermiyor | `the file contains no audio`, ya da çözücü hatası | `AudioConverter` |
| `BLOCKED_URL` | Adres geçersiz, şema http/https değil ya da izinli değil | `not a valid address`, `only http and https addresses are downloaded`, `the address is not allowed: <host>`, `invalid redirect address` | `AudioDownloader` |
