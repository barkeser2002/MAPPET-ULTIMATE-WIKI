# IScriptStorage.getBoolean

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean getBoolean(String key)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Değeri `true` ya da `false` olarak döndürür; yoksa `false`.

## Örnek

```javascript
function main(c)
{
    if (!c.getStorage().getBoolean("acik")) c.getSubject().send("Etkinlik kapalı.");
}
```
