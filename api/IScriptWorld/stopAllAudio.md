# IScriptWorld.stopAllAudio

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void stopAllAudio()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Mappet üzerinden başlatılmış bütün ses dosyalarını durdurur. Oyunun kendi seslerini kesmez.

## Örnek

```javascript
function main(c)
{
    c.getWorld().stopAllAudio();
}
```

Ayrıca bak: [Yeni sürüm: ses kontrolü](../../yenilikler/script/ses-kontrol.md)
