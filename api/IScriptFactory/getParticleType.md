# IScriptFactory.getParticleType

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
EnumParticleTypes getParticleType(String type)
```

Parçacık türünü adıyla bulur; sonuç `spawnParticles` çağrılarına verilir. Ad yanlışsa `null` döner.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var tur = mappet.getParticleType("flame");

    c.getWorld().spawnParticles(tur, true, pos.x, pos.y + 1, pos.z, 30, 0.3, 0.5, 0.3, 0.02);
}
```

Ayrıca bak: [Efekt adları](../../kopya-kagidi/efekt-adlari.md)
