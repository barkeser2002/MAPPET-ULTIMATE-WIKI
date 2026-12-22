# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](ses-hazirlama-4.md) · [sonraki](ses-hazirlama-6.md)

## Sunucu tarafı akışı (URL'den ses yükleme)

1. `loadAudio(ad)` adı çözer (`ServerAudio.resolve`, sıra: `upload:` kimliği → adres → özel ses → URL ses kimliği → `mappet/sounds` dosyası → aynı adla yüklü ses). Çözülemezse `false` ve log satırı (bir kez).
2. Adres ise `AudioPipeline.requestUrl` çağrılır; anahtar `url:<adres>`. Önceden hazırsa `true` döner. Hazır bir web sesi istendikçe en çok 10 dakikada bir arka planda yeniden indirilip denetlenir; dosya değiştiyse yenisi kullanılır, indirme başarısızsa eskisi kalır.
3. Kuyruğa girer (kayıt `QUEUED`), işçi thread'inde `DOWNLOADING` durumuna geçer.
4. İndirmeden önce adres denetlenir (`ServerAudio.allowed`): `UrlSounds.isAllowedUrl` (yalnızca http/https, özel IP ve DNS kontrolü; LAN için `integrations.allow_lan_sound_urls`) ve `audio.allowed_hosts` listesi. Her bağlantıda hedef IP tekrar denetlenir (`MappetSecurityJail.guardOutbound`).
5. Dosya indirilir (`AudioDownloader`, boyut sınırı `audio.max_file_mb`), biçimi tanınır, `originals` klasörüne yazılır.
6. `CONVERTING`: `AudioConverter` dosyayı doğrular ve OGG'ye çevirir (en çok 2 kanal, 48000 Hz, süre sınırı `audio.max_duration_min`).
7. `READY`: önbellekte, `isAudioReady` `true` döner. Başarısızsa `ERROR` ve sebep kaydedilir; `AudioLog.clean` ile temizlenmiş satır loga yazılır.

Durum makinesi (`AudioState`):

| Durum | Anlamı |
|---|---|
| `QUEUED` | İşlenmeyi bekliyor |
| `DOWNLOADING` | Kaynak dosya indiriliyor |
| `CONVERTING` | Doğrulanıyor ve OGG'ye çevriliyor |
| `READY` | Önbellekte, dağıtıma hazır |
| `ERROR` | Geri çevrildi ya da işlenemedi; sebep `getAudioError` ile okunur |
