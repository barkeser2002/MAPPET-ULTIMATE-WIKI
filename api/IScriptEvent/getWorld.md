# IScriptEvent.getWorld

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptWorld getWorld()
```

Olayın geçtiği dünyayı döndürür. Blok, parçacık, ses ve varlık doğurma işleri bu nesneyle yapılır.

Sunucu olaylarında ve `c.getServer().executeScript(...)` ile çalışan scriptte `null` gelir; o zaman `c.getServer().getWorld(0)` kullan.

## Örnek

```javascript
function main(c)
{
    var w = c.getWorld();
    var pos = c.getSubject().getPosition();

    w.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z);
}
```

Ayrıca bak: [IScriptWorld](../IScriptWorld/index.md)
