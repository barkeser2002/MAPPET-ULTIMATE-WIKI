# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](ses-hazirlama-4.md) · [sonraki](ses-hazirlama-6.md)

Durum makinesi (`AudioState`):

| Durum | Anlamı |
|---|---|
| `QUEUED` | İşlenmeyi bekliyor |
| `DOWNLOADING` | Kaynak dosya indiriliyor |
| `CONVERTING` | Doğrulanıyor ve OGG'ye çevriliyor |
| `READY` | Önbellekte, dağıtıma hazır |
| `ERROR` | Geri çevrildi ya da işlenemedi; sebep `getAudioError` ile okunur |

## Ayarlar ve komutlar

Ayarlar McLib ayar ekranında sunucu tarafında (`Mappet.java`). Kategori hiyerarşisi kodda `builder.category("audio")` ile verilmiştir; aşağıdaki yollar kodun okuduğu anahtarlardır.

| Yol (kategori.anahtar) | Tür | Varsayılan | Aralık | Taraf |
|---|---|---|---|---|
| `audio.max_file_mb` | int | 50 | 1–512 | Sunucu (açılışta okunur) |
| `audio.max_duration_min` | int | 20 | 1–240 | Sunucu (açılışta okunur) |
| `audio.allowed_hosts` | string | `""` (boş: her genel adres) | virgülle ayrılmış alan adları | Sunucu |
| `audio.max_uploads_mb` | int | 1024 | 16–65536 | Sunucu (yüklenen sesler diski) |
| `audio.max_downloads_mb` | int | 2048 | 64–65536 | Sunucu (indirilen sesler diski) |
| `integrations.allow_lan_sound_urls` | boolean | false | — | Sunucu (yerel ağ adreslerine izin) |

Notlar:
- `allowed_hosts` boşsa her genel adres kabul edilir; SSRF koruması her durumda geçerlidir.
- `max_duration_min` ayrıca dönüştürme süresini belirler: en az 10 dakika (`600000` ms) ya da süreye göre uzun bir süre.
- Ses dosyası sınırı `audio.max_file_mb` açılışta okunur; değiştirmek için sunucuyu yeniden başlatmak gerekir.
- Hazır olan sesler diskte kalır; indirilen sesler disk sınırı dolunca en uzun süredir istenmeyenler silinir ve script isterse yeniden indirilir.
