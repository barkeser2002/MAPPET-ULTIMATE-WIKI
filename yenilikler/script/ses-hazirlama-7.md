# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](ses-hazirlama-6.md)

## Sınırlar ve dikkat edilecekler

- `loadAudio` hemen döner; yüklemenin bittiğini varsaymayın. Önce `isAudioReady` ile kontrol edin.
- Başarısız bir ses için `loadAudio`, bekleme süresi dolana kadar `false` döner (ilk hatada 1 dakika, her yeni hatada iki katı). `getAudioError` ile sebebi okuyup script'i buna göre düzeltin (adresi, izinli alan adlarını, dosya biçimini).
- Yeni konan ya da değiştirilen dosya beklenmeden yeniden denenir. Değişmeyen bozuk dosya, sunucu yeniden başlayana kadar yeniden denenmez.
- Yerel ağ adresleri (`integrations.allow_lan_sound_urls` kapalıyken) reddedilir. Adreste yerel bir IP yazılıysa `loadAudio` hemen `false` döner ve `getAudioError` `not found: ...` metnini verir; yerel adrese çıkan bir alan adı ise indirme sırasında `BLOCKED_URL` olur.
- Sunucu günlüğündeki metinler, uzak sunucunun döndürdüğü içerik taşıyabilir; `AudioLog.clean` satır sonlarını ve `${...}` kalıplarını temizler.
- Sunucu kapanınca yarım kalan işler bir sonraki açılışta baştan yapılır.
- Ses adı en çok 2048 karakter olabilir.
