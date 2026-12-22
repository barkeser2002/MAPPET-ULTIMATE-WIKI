# IScriptFactory.loadAudio

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean loadAudio(String audio)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesi çalmadan önce sunucuda hazırlatır ve hemen döner. Ses hazırsa ya da sıraya alındıysa `true` döner. Ad çözülemez, adres yasak, ses son bir dakikada başarısız olmuş ya da kuyruk doluysa `false`.

- `audio`: `http://` ya da `https://` adresi, kayıtlı ses kimliği, panelden yüklenmiş sesin kimliği ya da dünyanın `mappet/sounds` klasöründeki dosya

## Örnek

```javascript
function main(c)
{
    if (!mappet.loadAudio("boss_theme")) print("Ses hazırlanamadı: " + mappet.getAudioError("boss_theme"));
}
```

Ayrıca bak: [Yeni sürüm: ses hazırlama](../../yenilikler/script/ses-hazirlama.md)
