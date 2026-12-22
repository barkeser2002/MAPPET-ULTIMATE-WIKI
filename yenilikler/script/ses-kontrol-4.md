# Çalan sesi script ile kontrol

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](ses-kontrol-3.md) · [sonraki](ses-kontrol-5.md)

| Sabit | Değer | Yer |
|---|---|---|
| Mesafe üst sınırı | 100000 | `network/common/sounds/PacketAudioPlay.java` `MAX_DISTANCE` |
| Varsayılan mesafe | 48 blok | `ServerAudioPlayer.DEFAULT_DISTANCE` |
| İstemci bekleyen dosya zaman aşımı | 60 sn (dosya artık istenmiyorsa) | `audio/AudioMix.java` `PENDING_MILLIS` |
| İstemci başlama tamponu | 1 sn | `client/audio/AudioEngine.java` `START_GRACE_MILLIS` |

Ses seviyesi, oyuncunun Minecraft ses ayarındaki ilgili kategori kaydırıcısıyla çarpılır (istemcide `AudioEngine.volume`). Yani script 1.0 verse bile oyuncu o kategoriyi kapatmışsa ses duyulmaz.

## Arayüz nasıl çalışır

Arayüz yoktur; bu konu tamamen script API'sidir. Sunucu her tik (`ServerAudioPlayer.onTick`, `EventHandler`) kayıtları ilerletir ve gerekli istemci paketlerini gönderir:

| Paket | Ne zaman | İstemcide |
|---|---|---|
| `PacketAudioPlay` | Ses ilk kez başlar ya da yeni oyuncu duymaya başlar | Ses kaynağı açılır |
| `PacketAudioControl` | `setAudioVolume`, `setAudioPitch`, `fadeAudio`, `seekAudio`, `pauseAudio`, `resumeAudio` | `AudioEngine.controlFromServer` seviyeyi/perdeyi değiştirir, fade'i yerel olarak tik tik işletir; ses atlar, duraklar ya da sürer |
| `PacketAudioStop` | `stopAudio`, `stopAllAudio`, fade 0'a ulaştı, oyuncu döngünün menzilinden ya da konumlu sesin boyutundan çıktı, döngünün bağlı olduğu varlık yok oldu | Ses durur. Süresi biten tek seferlik ses için paket gitmez, istemcide kendiliğinden biter |
