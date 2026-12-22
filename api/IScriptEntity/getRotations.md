# IScriptEntity.getRotations

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector getRotations()
```

Dönüş açılarını döndürür: `x` pitch (dikey), `y` yaw (yatay), `z` baş yaw'ı.

## Örnek

```javascript
function main(c)
{
    var r = c.getSubject().getRotations();

    c.getSubject().send("Yaw " + Math.round(r.y) + ", pitch " + Math.round(r.x));
}
```

Ayrıca bak: [ScriptVector](../ScriptVector/index.md)
