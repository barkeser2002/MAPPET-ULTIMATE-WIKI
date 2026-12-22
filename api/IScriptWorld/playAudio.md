# IScriptWorld.playAudio

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String playAudio(String audio, double x, double y, double z)
String playAudio(String audio, double x, double y, double z, double distance)
String playAudio(String audio, double x, double y, double z, double distance, boolean loop)
String playAudio(String audio, double x, double y, double z, double distance, boolean loop, float volume, float pitch)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ses dosyasını dünyada sabit bir noktadan çalar. Dönen metin (tutamak) sesi sonradan yönetmek için saklanır; çalınamadıysa `null`.

- `audio`: `https://` adresi, kayıtlı ses kimliği ya da `mappet/sounds` klasöründeki dosya
- `distance`: duyulma mesafesi (yoksa 48); `loop`: tekrarlansın mı
- `volume` 0-1, `pitch` 0.5-2

## Örnek

```javascript
function main(c)
{
    var ses = c.getWorld().playAudio("selale", 100, 64, 200, 32, true, 0.5, 1);

    if (ses) c.getServer().getStates().setString("selale_ses", ses);
}
```

Ayrıca bak: [Yeni sürüm: ses çalma](../../yenilikler/script/ses-calma-2.md)
