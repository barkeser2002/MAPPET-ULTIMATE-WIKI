# ScriptVector.subtract

[← ScriptVector](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector subtract(ScriptVector other)
```

Bu vektörden diğerini çıkarır ve yeni vektör döndürür. `hedef.subtract(kaynak)` kaynaktan hedefe giden yönü verir.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var hedef = s.rayTrace(32).getEntity();

    if (!hedef) return;

    // Hedefi oyuncuya doğru çek
    var yon = s.getPosition().subtract(hedef.getPosition()).normalize();

    hedef.setMotion(yon.x, 0.3, yon.z);
}
```
