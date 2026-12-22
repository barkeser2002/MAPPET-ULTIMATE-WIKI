# IScriptWorld.seekAudio

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean seekAudio(String handle, double millis)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesi başından `millis` milisaniye sonrasına atlatır (1000 = 1 saniye). Atlatma bütün dinleyicilerde aynıdır. Mappet 1.3.19 ve üstünde vardır.

- Ses henüz başlamadıysa verilen yer başlangıç noktası olur.
- Döngüdeki ses uzunluğunu aşan değerde başa sarar; tek seferlik ses sona atlar ve biter.
- Tutamak bilinmiyorsa ya da değer eksi ise `false` döner.

## Örnek

```javascript
function main(c)
{
    var ses = c.getServer().getStates().getString("selale_ses");

    c.getWorld().seekAudio(ses, 30000); // 30. saniyeye git
}
```

Ayrıca bak: [Yeni sürüm: ses konumu](../../yenilikler/script/ses-konum.md)
