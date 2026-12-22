# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](ses-hazirlama-2.md)

Script, bir sesi oyuncuya çalmadan önce sunucuda hazırlamak için `mappet.loadAudio` kullanır. Hazırlık arka planda yapılır; `mappet.isAudioReady` ile durumu sorulur, `mappet.getAudioError` ile neden hazır olmadığı okunur. Kullanan: harita yapımcısı (script yazan).

## Nasıl kullanılır

- `loadAudio` hemen döner; indirme ve OGG'ye çevirme sunucunun işçi thread'lerinde yapılır (`ServerAudio`, 2 işçi, kuyruk 64).
- Aynı ses için tekrar `loadAudio` çağırmak zararsızdır: zaten hazırsa ya da hazırlanıyorsa bir şey yapmaz.
- Hazır olduğunu anlamak için `isAudioReady` ile yokla. Hazır değilse `getAudioError` ile nedenini oku.
- Başarısız bir ses ilk hatadan sonra 1 dakika yeniden denenmez; sonraki her hatada bekleme iki katına çıkar (1, 2, 4 ... en çok 64 dakika). Dosyanın kendisi yüzünden reddedilen ses (bozuk, çok uzun ya da ses olmayan dosya), dosya değişene kadar yeniden denenmez.
- Ses adı şunlardan biri olabilir: `http(s)://` adresi, özel ses (sound event), URL ses kimliği, dünya `mappet/sounds` klasöründeki dosya (uzantı yazılmayabilir) veya panelin Uploads sekmesindeki yüklü sesin kimliği (`upload:ID`).
- Script aynı adı `loadAudio`, `isAudioReady`, `getAudioError` ve oynatma metotlarında aynen vermelidir.

## Script API

### `loadAudio(String audio)` — `IScriptFactory` (global `mappet`), uygulama: `ScriptFactory`

- `audio`: yukarıdaki ses adlarından biri.
- Dönüş: `true` ses hazırsa ya da hazırlanmak üzere sıraya alındıysa (ya da zaten işleniyorsa); `false` ad çözülemediyse, adres yasaksa, kuyruk doluysa, ses az önce başarısız olduysa veya ses sistemi çalışmıyorsa.
- Not: `false` dönmesi "ses yok" demektir; tekrar hazırlamayı denemek için `getAudioError` ile sebebe bak.
