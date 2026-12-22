# IScriptRayTrace.getHitPosition

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector getHitPosition()
```

Işının çarptığı tam noktayı (ondalıklı) döndürür. Efekti yüzeyde göstermek için `getBlock`'tan uygundur.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTrace(32);

    if (ray.isMissed()) return;

    var n = ray.getHitPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("crit"), true, n.x, n.y, n.z, 20, 0.1, 0.1, 0.1, 0.1);
}
```

Ayrıca bak: [ScriptVector](../ScriptVector/index.md)
