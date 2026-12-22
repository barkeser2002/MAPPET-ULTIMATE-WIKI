# IScriptPlayer.playStaticAudio

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String playStaticAudio(String audio)
String playStaticAudio(String audio, boolean loop)
String playStaticAudio(String audio, boolean loop, float volume, float pitch)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ses dosyasını yalnızca bu oyuncuya, konumsuz çalar. Dönen metin `stopAudio` için saklanır; çalınamadıysa `null`.

- `audio`: `https://` adresi, kayıtlı ses kimliği ya da `mappet/sounds` klasöründeki dosya
- `loop`: tekrarlansın mı; `volume` 0-1, `pitch` 0.5-2

## Örnek

```javascript
function main(c)
{
    var ses = c.getSubject().playStaticAudio("lobi_muzigi", true, 0.5, 1);

    if (ses) c.getSubject().getStates().setString("muzik", ses);
}
```

Ayrıca bak: [Yeni sürüm: ses çalma](../../yenilikler/script/ses-calma-3.md)
