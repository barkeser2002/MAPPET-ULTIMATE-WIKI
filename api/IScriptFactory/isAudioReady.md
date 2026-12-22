# IScriptFactory.isAudioReady

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isAudioReady(String audio)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesin sunucuda hazır olup olmadığını söyler. `loadAudio` çağrısındaki adın aynısı verilir.

## Örnek

```javascript
function main(c)
{
    if (mappet.isAudioReady("boss_theme")) c.getSubject().playStaticAudio("boss_theme");
    else mappet.loadAudio("boss_theme");
}
```

Ayrıca bak: [Yeni sürüm: ses hazırlama](../../yenilikler/script/ses-hazirlama-2.md)
