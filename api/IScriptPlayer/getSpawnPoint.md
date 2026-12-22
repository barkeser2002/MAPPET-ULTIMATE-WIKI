# IScriptPlayer.getSpawnPoint

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector getSpawnPoint()
```

Oyuncunun yeniden doğma noktasını döndürür; kendine ait noktası yoksa dünyanın doğma noktası gelir.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();
    var ev = p.getSpawnPoint();

    p.setPosition(ev.x + 0.5, ev.y, ev.z + 0.5);
}
```

Ayrıca bak: [ScriptVector](../ScriptVector/index.md)
