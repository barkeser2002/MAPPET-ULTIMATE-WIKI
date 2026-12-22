# IScriptEntity.rayTrace

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptRayTrace rayTrace(double maxDistance)
```

Bakış yönünde ışın gönderir ve çarptığı ilk şeyi döndürür: blok, varlık ya da hiçbiri. Varlıkları da yakalar.

- `maxDistance`: en uzak mesafe (blok)

Sonuç: [IScriptRayTrace](../IScriptRayTrace/index.md).

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var ray = s.rayTrace(32);

    if (ray.isEntity()) ray.getEntity().setMotion(0, 1, 0);
    else if (ray.isBlock()) s.send("Bloğa bakıyorsun.");
    else s.send("Hiçbir şeye bakmıyorsun.");
}
```

Ayrıca bak: [Bakılan varlık](../../rehberler/hedefleme/bakilan-varlik.md)
