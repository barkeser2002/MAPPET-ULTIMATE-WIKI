# IScriptWorld.isAudioPaused

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isAudioPaused(String handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ses duraklatılmış mı, söyler. Tutamak bilinmiyorsa `false` döner. Mappet 1.3.19 ve üstünde vardır.

## Örnek

```javascript
// Aynı düğmeyle duraklat ve sürdür
function main(c)
{
    var w = c.getWorld();
    var ses = c.getServer().getStates().getString("selale_ses");

    if (w.isAudioPaused(ses)) w.resumeAudio(ses);
    else w.pauseAudio(ses);
}
```

Ayrıca bak: [Yeni sürüm: ses konumu](../../yenilikler/script/ses-konum.md)
