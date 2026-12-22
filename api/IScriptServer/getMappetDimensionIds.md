# IScriptServer.getMappetDimensionIds

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> getMappetDimensionIds()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tanımlı bütün Mappet boyutlarının kimliklerini alfabetik sırayla listeler. Kapalı boyutlar da listede yer alır.

## Örnek

```javascript
function main(c)
{
    var ids = c.getServer().getMappetDimensionIds();

    for (var i = 0; i < ids.size(); i++) c.getSubject().send("- " + ids.get(i));
}
```
