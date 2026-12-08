# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](ses-hazirlama-5.md)

## Arayüz nasıl çalışır

Bu konu GUI değildir; sunucu tarafı script API'sidir.

## Sınırlar ve dikkat edilecekler

- `loadAudio` hemen döner; yüklemenin bittiğini varsaymayın. Önce `isAudioReady` ile kontrol edin.
- Başarısız bir ses `loadAudio` ile yeniden denenir ancak 1 dakika içinde tekrar `false` döner. `getAudioError` ile sebebi okuyup script'i buna göre düzeltin (adresi, izinli alan adlarını, dosya biçimini).
- Yeni konan dosya ya da düzeltilen ayar beklenmeden yeniden denenir; değişmeyen dosyanın reddi bir sonraki denemeyi bekletir.
- Yerel ağ adresleri (`integrations.allow_lan_sound_urls` kapalıyken) reddedilir; `BLOCKED_URL` olarak görünür.
- Sunucu günlüğündeki metinler, uzak sunucunun döndürdüğü içerik taşıyabilir; `AudioLog.clean` satır sonlarını ve `${...}` kalıplarını temizler.
- Sunucu kapanınca yarım kalan işler bir sonraki açılışta baştan yapılır.
- Ses adı en çok 2048 karakter olabilir.
