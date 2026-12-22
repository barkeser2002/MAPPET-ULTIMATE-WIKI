# IScriptRayTrace.getMinecraftRayTraceResult

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
RayTraceResult getMinecraftRayTraceResult()
```

Ham Minecraft ışın sonucunu döndürür. Çarpılan yüz (`field_178784_b`) gibi API'de olmayan bilgiler için kullanılır.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTraceBlock(32);

    if (ray.isBlock()) c.getSubject().send("Yüz: " + ray.getMinecraftRayTraceResult().field_178784_b);
}
```
