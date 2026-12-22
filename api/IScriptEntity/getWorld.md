# IScriptEntity.getWorld

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptWorld getWorld()
```

Varlığın bulunduğu dünyayı döndürür. Varlık başka boyuttaysa `c.getWorld()` ile aynı değildir.

## Örnek

```javascript
function main(c)
{
    var p = c.getServer().getPlayer("Notch");

    if (p) p.getWorld().setRaining(true);
}
```

Ayrıca bak: [IScriptWorld](../IScriptWorld/index.md)
