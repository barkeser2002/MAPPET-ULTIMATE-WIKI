# IScriptEntity.setPosition

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setPosition(double x, double y, double z)
```

Varlığı aynı dünyada verilen noktaya ışınlar. Düşerken ışınlanan oyuncu hasar almasın diye ardından `setFallDistance(0)` çağır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.setPosition(100.5, 64, 200.5);
    s.setFallDistance(0);
}
```

Ayrıca bak: [Işınlanma](../../rehberler/hareket/isinlanma.md)
