# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](ses-calma-2.md)

Mappet'in kendi ses motoruyla script'ten ses dosyası çalar. Harita yapımcısı, olay (event) ve tetikleyici scriptlerinde kullanır: karşılama sesi, ortam sesi, NPC konuşması, arka plan müziği. Ses sunucuda OGG'ye çevrilip oyunculara gönderilir; ses sistemi için ayrı bir ses sohbeti (voice chat) modu gerekmez.

## Nasıl kullanılır

- Üç ayrı çağrı yeri vardır, her biri farklı bir **mod** üretir:

| Çağrı | Nesne | Mod | Ses nereden gelir |
|---|---|---|---|
| `c.getWorld().playAudio(...)` | `IScriptWorld` | `LOCATIONAL` | Dünyada sabit bir nokta, mesafeyle azalarak |
| `c.getSubject().playAudio(...)` (varlık) | `IScriptEntity` (NPC, mob vb.) | `ENTITY` | Varlıktan, varlık hareket ettikçe takip eder |
| `player.playStaticAudio(...)` | `IScriptPlayer` | `STATIC` | Yalnız o oyuncunun kulağında, mesafe yok |

- `EVERYONE` modu (herkese konumsuz, sonradan girenlere de çalan döngü) script API'sinde **yoktur**. Yalnız `VoiceAudioTriggerBlock` ve `VoiceAudioNode` (tetikleyici/olay düğümü) tarafından kullanılır.
- Her çağrı bir **tutamak** (handle, `String`) döndürür. Bu tutamakla `stopAudio`, `setAudioVolume`, `setAudioPitch`, `fadeAudio` çağrılır.
- Ses dosyası şu kaynaklardan biri olabilir: `http(s)://` bağlantısı (mp3, ogg, wav), Mappet özel ses kimliği, Mappet URL ses kimliği veya sunucunun `sounds` klasöründeki dosya.
- Ses sunucuda henüz hazır değilse, hazır olunca çalmaya başlar. Gecikmeyi önlemek için `mappet.loadAudio(...)` ile önceden yükleyin (`IScriptFactory` içinde geçer, `IScriptFactory.java:961` satırında anılır).
- Tutamak `null` dönerse: ses yüklenemedi, sunucu nesne/oyuncu boş, konum sonlu değil, ya da aynı anda 256 ses (`AudioPlays.MAX_PLAYS`) çalıyor (bekleyenler de sayılır).
