# IScriptEntity.getHeight

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getHeight()
```

Çarpışma kutusunun yüksekliğini döndürür. Oyuncuda 1.8'dir. Efekti gövdenin ortasına koymak için yarısı alınır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();
    var tur = mappet.getParticleType("heart");

    c.getWorld().spawnParticles(tur, true, pos.x, pos.y + s.getHeight() / 2, pos.z, 5, 0.3, 0.3, 0.3, 0);
}
```
