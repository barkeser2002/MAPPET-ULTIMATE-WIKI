# IScriptWorld.stopAudio

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean stopAudio(String handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

`playAudio` ile başlatılan sesi durdurur. Tutamak biliniyorsa `true` döner.

## Örnek

```javascript
function main(c)
{
    c.getWorld().stopAudio(c.getServer().getStates().getString("selale_ses"));
}
```

Ayrıca bak: [Yeni sürüm: ses çalma](../../yenilikler/script/ses-calma-3.md)
