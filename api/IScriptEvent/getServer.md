# IScriptEvent.getServer

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptServer getServer()
```

Sunucuyu döndürür. Oyuncu listesi, seçiciyle varlık arama ve genel state'ler buradadır.

## Örnek

```javascript
function main(c)
{
    c.send("Çevrim içi oyuncu: " + c.getServer().getAllPlayers().size());
}
```

Ayrıca bak: [IScriptServer](../IScriptServer/index.md)
