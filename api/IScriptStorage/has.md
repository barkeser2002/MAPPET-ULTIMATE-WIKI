# IScriptStorage.has

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean has(String key)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bu anahtarda kayıt var mı, söyler.

## Örnek

```javascript
function main(c)
{
    if (!c.getStorage().has("kurulum")) c.getStorage().set("kurulum", true);
}
```
