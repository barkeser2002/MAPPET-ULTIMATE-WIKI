# IScriptEntity.playAudio

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String playAudio(String audio)
String playAudio(String audio, double distance)
String playAudio(String audio, double distance, boolean loop)
String playAudio(String audio, double distance, boolean loop, float volume, float pitch)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ses dosyasını varlığa bağlı çalar; ses varlıkla birlikte hareket eder. Dönen metin, sesi durdurmak için saklanır; çalınamadıysa `null`.

- `distance`: duyulma mesafesi (yoksa 48 blok)
- `loop`: `stopAudio` çağrılana kadar tekrarlansın mı
- `volume` 0-1, `pitch` 0.5-2

## Örnek

```javascript
function main(c)
{
    var ses = c.getSubject().playAudio("motor", 32, true, 0.6, 1);

    if (ses) c.getSubject().getStates().setString("motor_ses", ses);
}
```

Ayrıca bak: [Yeni sürüm: ses çalma](../../yenilikler/script/ses-calma-2.md)
