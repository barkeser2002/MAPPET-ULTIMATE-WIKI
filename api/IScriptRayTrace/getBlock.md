# IScriptRayTrace.getBlock

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector getBlock()
```

Çarpılan bloğun koordinatını döndürür (blok durumunu değil). Yalnızca `isBlock()` doğruyken çağır: ışın varlığa çarptıysa hata oluşur, hiçbir şeye çarpmadıysa `null` gelebilir. Blok durumu için `world.getBlock(...)` kullan.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTraceBlock(32);

    if (!ray.isBlock()) return;

    var b = ray.getBlock();

    c.getWorld().setBlock(mappet.createBlockState("minecraft:diamond_block"), b.x, b.y, b.z);
}
```

Ayrıca bak: [ScriptVector](../ScriptVector/index.md)
