# IScriptEntity.getLook

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector getLook()
```

Baktığı yönün birim vektörünü döndürür. Konuma çarpanla eklenince "önündeki nokta" bulunur.

## Örnek

```javascript
function main(c)
{
    // 3 blok önündeki nokta
    var s = c.getSubject();
    var pos = s.getPosition();
    var bak = s.getLook();
    var tur = mappet.getParticleType("cloud");

    c.getWorld().spawnParticles(tur, true, pos.x + bak.x * 3, pos.y + s.getEyeHeight() + bak.y * 3, pos.z + bak.z * 3, 10, 0.1, 0.1, 0.1, 0);
}
```

Ayrıca bak: [Hedef bulma](../../rehberler/hedefleme/index.md) · [ScriptVector](../ScriptVector/index.md)
