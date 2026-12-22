# IScriptStorage.remove

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void remove(String key)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Anahtarı siler; yoksa bir şey yapmaz.

## Örnek

```javascript
function main(c)
{
    c.getStorage().remove("ayar");
}
```
