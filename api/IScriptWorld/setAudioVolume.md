# IScriptWorld.setAudioVolume

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean setAudioVolume(String handle, float volume)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Çalan sesin düzeyini hemen değiştirir (0-1). Tutamak biliniyorsa `true` döner.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");

    c.getWorld().setAudioVolume(ses, 0.2);
}
```

Ayrıca bak: [Yeni sürüm: ses kontrolü](../../yenilikler/script/ses-kontrol-2.md)
