# IScriptFactory.getAudioError

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getAudioError(String audio)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesin neden hazırlanamadığını metin olarak döndürür; sorun yoksa ya da ses hâlâ hazırlanıyorsa `null`.

## Örnek

```javascript
function main(c)
{
    var hata = mappet.getAudioError("boss_theme");

    if (hata !== null) c.getSubject().send("Ses hatası: " + hata);
}
```

Ayrıca bak: [Hata metinleri](../../yenilikler/script/ses-hazirlama-3.md)
