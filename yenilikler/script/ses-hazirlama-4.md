# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](ses-hazirlama-3.md) · [sonraki](ses-hazirlama-5.md)

| Reason | Anlamı | Örnek ayrıntı metni | Kaynak |
|---|---|---|---|
| `HTTP_ERROR` | Sunucu HTTP hatası döndü | `HTTP <kod>`, `HTTP <kod> without a Location header` | `AudioDownloader` |
| `TRUNCATED` | Bağlantı yarıda kesildi | `connection lost after <n> bytes: ...`, `<alınan> of <beklenen> bytes received` | `AudioDownloader` |
| `TOO_MANY_REDIRECTS` | Yönlendirme sınırı aşıldı | `more than <MAX_REDIRECTS> redirects` | `AudioDownloader` |

Sebebi olmayan hatalarda metin, IOException mesajı ya da Java'nın `toString()` çıktısıdır.

## Sunucu tarafı akışı (URL'den ses yükleme)

1. `loadAudio(ad)` adı çözer (`ServerAudio.resolve`, sıra: `upload:` kimliği → adres → özel ses → URL ses kimliği → `mappet/sounds` dosyası → aynı adla yüklü ses). Çözülemezse `false` ve log satırı (bir kez).
2. Adres ise `AudioPipeline.requestUrl` çağrılır; anahtar `url:<adres>`. Önceden hazırsa `true` döner.
3. Kuyruğa girer (kayıt `QUEUED`), işçi thread'inde `DOWNLOADING` durumuna geçer.
4. İndirmeden önce adres denetlenir (`ServerAudio.allowed`): `UrlSounds.isAllowedUrl` (yalnızca http/https, özel IP ve DNS kontrolü; LAN için `integrations.allow_lan_sound_urls`) ve `audio.allowed_hosts` listesi. Her bağlantıda hedef IP tekrar denetlenir (`MappetSecurityJail.guardOutbound`).
5. Dosya indirilir (`AudioDownloader`, boyut sınırı `audio.max_file_mb`), biçimi tanınır, `originals` klasörüne yazılır.
6. `CONVERTING`: `AudioConverter` dosyayı doğrular ve OGG'ye çevirir (en çok 2 kanal, 48000 Hz, süre sınırı `audio.max_duration_min`).
7. `READY`: önbellekte, `isAudioReady` `true` döner. Başarısızsa `ERROR` ve sebep kaydedilir; `AudioLog.clean` ile temizlenmiş satır loga yazılır.
