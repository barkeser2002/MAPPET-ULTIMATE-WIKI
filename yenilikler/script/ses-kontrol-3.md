# Çalan sesi script ile kontrol

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](ses-kontrol-2.md) · [sonraki](ses-kontrol-4.md)

Fade kuralları:
- `ticks <= 0`: fade yok. `volume > 0` ise `setAudioVolume` gibi davranır; `volume == 0` ise sesi hemen durdurur.
- Henüz başlamamış ses (dosya yükleniyor): fade, ses başladığı anda başlar. Hedef 0 ise bekleyen ses hemen silinir ve tutamak sonradan bilinmez olur.
- Yeni `setAudioVolume` ya da yeni `fadeAudio`, devam eden fade'in yerini alır.

### `stopSound(String event)` / `stopSound(String event, String category)` / `stopAllSounds()` — `IScriptWorld`

Bunlar Mappet sesi DEĞİLDİR. Minecraft'ın kendi sesleri için (`MC|StopSound` paketi) tüm oyunculara gönderilir. Mappet seslerini durdurmak için `stopAudio` / `stopAllAudio` kullan.

### `playSound(String event, double x, double y, double z, float volume, float pitch)` — `IScriptWorld`

Minecraft'ın kendi ses olayı, herkese gider. Mappet sesi değildir, `setAudioVolume` ile kontrol edilemez.

### `isVoiceChatAvailable()` — `IScriptWorld` (deprecated)

Her zaman `true` döner. Eski script uyumluluğu için.

## Ayarlar ve komutlar

Bu konu için McLib ayar ekranında ya da komutta ayar yoktur (sınırlar kodda sabittir, aşağıya bak).

| Sabit | Değer | Yer |
|---|---|---|
| Eşzamanlı en fazla ses | 256 (bekleyenler dahil) | `audio/AudioPlays.java` `MAX_PLAYS` |
| Aynı ses için bekleyen en fazla | 8 | `audio/AudioPlays.java` `MAX_PENDING_PER_SOUND` |
| Dosyası hazır olmayan kayıt | 15 dk sonra silinir | `AudioPlays.PENDING_MILLIS` |
| Tek seferlik ses bitiş tamponu | 2 sn | `AudioPlays.END_GRACE_MILLIS` |
| Menzil tamponu (duyma) | +16 blok | `AudioPlays.HEAR_MARGIN` |
| Döngü dinleyici kontrolü | 1 sn | `AudioPlays.LOOP_CHECK_MILLIS` |
| En uzun fade | 72000 tik (1 saat) | `AudioPlays.MAX_FADE_TICKS` |
| Perde sınırı | 0.5..2 | `audio/AudioMix.java` `MIN_PITCH`, `MAX_PITCH` |
