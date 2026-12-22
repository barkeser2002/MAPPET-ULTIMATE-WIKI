# IScriptWorld.setAudioPitch

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean setAudioPitch(String handle, float pitch)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Çalan sesin perdesini hemen değiştirir (0.5-2). Tutamak biliniyorsa `true` döner.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");

    c.getWorld().setAudioPitch(ses, 0.7); // yavaş ve kalın
}
```

Ayrıca bak: [Yeni sürüm: ses kontrolü](../../yenilikler/script/ses-kontrol-2.md)
