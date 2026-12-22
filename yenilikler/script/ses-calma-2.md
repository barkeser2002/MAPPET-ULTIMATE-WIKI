# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](ses-calma.md) · [sonraki](ses-calma-3.md)

- `EVERYONE` modu (herkese konumsuz, sonradan girenlere de çalan döngü) script API'sinde **yoktur**. Yalnız `VoiceAudioTriggerBlock` ve `VoiceAudioNode` (tetikleyici/olay düğümü) tarafından kullanılır.
- Her çağrı bir **tutamak** (handle, `String`) döndürür. Bu tutamakla `stopAudio`, `setAudioVolume`, `setAudioPitch`, `fadeAudio` çağrılır.
- Ses dosyası şu kaynaklardan biri olabilir: `http(s)://` bağlantısı (mp3, ogg, wav), Mappet özel ses kimliği, Mappet URL ses kimliği, dünyanın `mappet/sounds` klasöründeki dosya veya panelden yüklenmiş ses (`upload:ID`).
- Ses sunucuda henüz hazır değilse, hazır olunca çalmaya başlar. Gecikmeyi önlemek için `mappet.loadAudio(...)` ile önceden yükleyin ([ses hazırlama](ses-hazirlama.md)).
- Tutamak şu durumlarda `null` döner: ses adı bulunamadı ya da adres yasak, ses az önce hata verdi (nedeni `mappet.getAudioError` söyler), konum geçerli bir sayı değil, ya da aynı anda 256 ses (`AudioPlays.MAX_PLAYS`) çalıyor (bekleyenler de sayılır).

## Script API

### `playAudio(String audio, double x, double y, double z)` — `IScriptWorld`

Sabit noktadan çalar. Varsayılan mesafe 48 blok, döngü yok, ses seviyesi 1, perde 1. Dönüş: tutamak veya `null`.

```js
var pos = c.getSubject().getPosition();
var handle = c.getWorld().playAudio("welcome", pos.x, pos.y, pos.z);
```

### `playAudio(String audio, double x, double y, double z, double distance)` — `IScriptWorld`

Aynı, ama en uzun duyulma mesafesi (blok) verilir. `distance` 0, negatif ya da NaN ise 48 kullanılır; üst sınır 100000.

```js
c.getWorld().playAudio("https://example.com/ambient.ogg", pos.x, pos.y, pos.z, 32);
```
