# IScriptStorage.get

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Object get(String key)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Değeri kendi türünde döndürür; yoksa `null`.

## Örnek

```javascript
function main(c)
{
    if (c.getStorage().get("ilk") === null) c.getStorage().set("ilk", true);
}
```
