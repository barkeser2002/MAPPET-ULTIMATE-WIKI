# IScriptWorld.getAudioDuration

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getAudioDuration(String handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesin uzunluğunu milisaniye olarak döndürür. Ses henüz başlamadıysa ya da tutamak bilinmiyorsa -1 gelir; bu yüzden `playAudio` ile aynı anda okunamaz. Mappet 1.3.19 ve üstünde vardır.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");
    var sure = c.getWorld().getAudioDuration(ses);

    if (sure > 0) c.getSubject().send("Uzunluk: " + Math.floor(sure / 1000) + " sn");
}
```

Ayrıca bak: [Yeni sürüm: ses konumu](../../yenilikler/script/ses-konum.md)
