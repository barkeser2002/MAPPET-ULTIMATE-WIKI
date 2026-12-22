# IScriptFactory.vector2

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Vector2d vector2()
Vector2d vector2(double x, double y)
Vector2d vector2(Vector2d v)
```

İki bileşenli `Vector2d` oluşturur ya da kopyalar. Alanları `x` ve `y`.

## Örnek

```javascript
var a = mappet.vector2(3, 4);
var b = mappet.vector2(a);

b.x = 10;
print(a.length()); // 5
```
