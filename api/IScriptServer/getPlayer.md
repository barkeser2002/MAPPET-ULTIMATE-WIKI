# IScriptServer.getPlayer

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptPlayer getPlayer(String username)
```

Oyuncuyu adıyla bulur; çevrim içi değilse `null` döner.

## Örnek

```javascript
function main(c)
{
    var p = c.getServer().getPlayer("Notch");

    if (p) p.send("Seni arıyorlar!");
}
```

Ayrıca bak: [IScriptPlayer](../IScriptPlayer/index.md)
