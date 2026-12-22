# IScriptWorld.resumeAudio

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean resumeAudio(String handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Duraklatılmış sesi kaldığı yerden sürdürür. Tutamak biliniyorsa `true` döner. Mappet 1.3.19 ve üstünde vardır.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");

    c.getWorld().resumeAudio(ses);
}
```

Ayrıca bak: [Yeni sürüm: ses konumu](../../yenilikler/script/ses-konum.md)
