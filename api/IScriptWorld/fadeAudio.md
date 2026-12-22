# IScriptWorld.fadeAudio

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean fadeAudio(String handle, float volume, int ticks)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesin düzeyini `ticks` tick içinde yumuşakça hedefe götürür. Hedef 0 ise ses sonunda durur.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");

    c.getWorld().fadeAudio(ses, 0, 60); // 3 saniyede kıs ve durdur
}
```

Ayrıca bak: [Yeni sürüm: ses kontrolü](../../yenilikler/script/ses-kontrol-2.md)
