# IScriptEntity.rayTraceBlock

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptRayTrace rayTraceBlock(double maxDistance)
```

`rayTrace` gibidir ama varlıkları yok sayar; yalnızca blok arar.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTraceBlock(64);

    if (ray.isBlock())
    {
        var b = ray.getBlock();
        c.getSubject().send("Blok: " + b.x + " " + b.y + " " + b.z);
    }
}
```

Ayrıca bak: [Bakılan blok](../../rehberler/hedefleme/bakilan-blok.md) · [IScriptRayTrace](../IScriptRayTrace/index.md)
