# IScriptStorage.getKeys

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> getKeys()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bütün anahtarları alfabetik sırayla liste olarak döndürür.

## Örnek

```javascript
function main(c)
{
    var adlar = c.getStorage().getKeys();

    for (var i = 0; i < adlar.size(); i++) c.getSubject().send(adlar.get(i));
}
```
