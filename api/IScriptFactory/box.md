# IScriptFactory.box

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptBox box(double minX, double minY, double minZ, double maxX, double maxY, double maxZ)
```

İki köşeden kutu ([ScriptBox](../ScriptBox/index.md)) oluşturur. Köşelerin sırası önemli değildir; küçük ve büyük değerler kendiliğinden sıralanır.

## Örnek

```javascript
function main(c)
{
    var bolge = mappet.box(-10, 60, -10, 10, 70, 10);

    if (bolge.contains(c.getSubject().getPosition())) c.getSubject().send("Bölgenin içindesin.");
}
```
