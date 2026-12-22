# IScriptStorage.getString

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getString(String key)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Değeri metin olarak döndürür; yoksa boş metin. Sayı kaydedildiyse ondalıklı gelir (`5` yerine `"5.0"`).

## Örnek

```javascript
function main(c)
{
    var kayit = String(c.getStorage().getString("ayar"));
    var ayar = kayit ? JSON.parse(kayit) : { hiz: 1 };

    c.getSubject().send("Hız: " + ayar.hiz);
}
```
