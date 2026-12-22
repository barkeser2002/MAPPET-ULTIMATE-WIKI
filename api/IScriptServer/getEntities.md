# IScriptServer.getEntities

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<IScriptEntity> getEntities(String targetSelector)
```

Komutlardaki hedef seçiciyle (`@a`, `@e[...]`) varlıkları bulur. Seçici hatalıysa hata vermez, boş liste döner.

## Örnek

```javascript
function main(c)
{
    var zombiler = c.getServer().getEntities("@e[type=zombie]");

    for (var i = 0; i < zombiler.size(); i++) zombiler.get(i).setBurning(5);
}
```

Ayrıca bak: [Seçici ile bulma](../../rehberler/hedefleme/secici-ile-bulma.md) · [IScriptEntity](../IScriptEntity/index.md)
