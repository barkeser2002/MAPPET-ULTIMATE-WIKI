# IScriptEvent.getPlayer

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptPlayer getPlayer()
```

Özne ya da nesneden oyuncu olan ilk varlığı döndürür; ikisi de oyuncu değilse `null`. Yalnızca oyuncuyla ilgilenen scriptte `getSubject()` ve `isPlayer()` denetiminin kısa yoludur.

## Örnek

```javascript
function main(c)
{
    var p = c.getPlayer();

    if (p) p.sendActionBar("Seviyen: " + p.getXpLevel());
}
```

Ayrıca bak: [IScriptPlayer](../IScriptPlayer/index.md)
