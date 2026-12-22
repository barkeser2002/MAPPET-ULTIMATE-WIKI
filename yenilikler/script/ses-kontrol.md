# Çalan sesi script ile kontrol

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](ses-kontrol-2.md)

Script ile başlatılan bir Mappet sesinin (`playAudio`) seviyesini, perdesini ve fade'ini sonradan değiştirmeye yarar. Kullanan: harita yapımcısı (müzik geçişi, ortam sesi kısma, sesi yavaşça kapatma). Her çağrı bir tutamak (handle, metin) ister; tutamak `playAudio` dönüşünden alınır.

## Nasıl kullanılır

1. Sesi başlat ve dönen tutamağı bir değişkende sakla:

   ```js
   var handle = c.getWorld().playAudio("ambient", 100, 64, 200, 32, true);
   ```

2. Tutamakla kontrol et: `setAudioVolume`, `setAudioPitch`, `fadeAudio`. Atlatma, duraklatma ve konum okuma: [Sesi atlatma ve duraklatma](ses-konum.md).
3. Durdurmak için `stopAudio(handle)` ya da tüm Mappet seslerini için `stopAllAudio()`.
4. Tutamak bilinmiyorsa (ses bitmiş, durdurulmuş ya da hiç başlamamış ve silinmiş) metotlar `false` döner, hata atmaz.
5. Gecikmeli işlem için `c.scheduleScript(ticks, function (c) { ... })` içinde aynı tutamağı kullan (örnek `stopAudio` doc'unda var).

## Script API

### `playAudio(String audio, double x, double y, double z)` — `IScriptWorld`

Konumlu ses. Varsayılan mesafe 48 blok, ses 1.0, perde 1.0, döngü yok. Dönüş: tutamak ya da `null`.

### `playAudio(String audio, double x, double y, double z, double distance)` — `IScriptWorld`

Aynı, mesafe ayarlı. Mesafe 0 veya geçersizse 48 kullanılır; üst sınır 100000.

### `playAudio(String audio, double x, double y, double z, double distance, boolean loop)` — `IScriptWorld`

Aynı, döngü ayarlı. Döngü, `stopAudio` çağrılana kadar tekrarlar. Döngü sonradan menzile giren oyunculara da çalar, menzilden çıkanda durur.
