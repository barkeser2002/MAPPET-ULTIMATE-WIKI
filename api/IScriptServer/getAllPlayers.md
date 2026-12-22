# IScriptServer.getAllPlayers

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<IScriptPlayer> getAllPlayers()
```

Çevrim içi bütün oyuncuları Java listesi olarak döndürür: `size()` ve `get(i)` ile gezilir.

## Örnek

```javascript
function main(c)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        liste.get(i).sendActionBar("§eEtkinlik başlıyor!");
    }
}
```

Ayrıca bak: [IScriptPlayer](../IScriptPlayer/index.md)
