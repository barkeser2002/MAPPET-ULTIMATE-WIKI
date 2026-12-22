# IScriptWorld.pauseAudio

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean pauseAudio(String handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Çalan sesi duraklatır ve konumunu korur; duraklatılmış ses kendiliğinden bitmez. Tutamak biliniyorsa `true` döner. Mappet 1.3.19 ve üstünde vardır.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");

    c.getWorld().pauseAudio(ses);
}
```

Ayrıca bak: [Yeni sürüm: ses konumu](../../yenilikler/script/ses-konum.md)
