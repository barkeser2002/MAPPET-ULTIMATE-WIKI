# IScriptWorld.getAudioPosition

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getAudioPosition(String handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesin şu anki konumunu milisaniye olarak döndürür; tutamak bilinmiyorsa -1. Konum sunucu tick'iyle sayılır, sunucu takılırsa gerçek süreden geri kalabilir. Mappet 1.3.19 ve üstünde vardır.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");
    var konum = c.getWorld().getAudioPosition(ses);

    if (konum >= 0) c.getSubject().send("Geçen süre: " + Math.floor(konum / 1000) + " sn");
}
```

Ayrıca bak: [Yeni sürüm: ses konumu](../../yenilikler/script/ses-konum.md)
