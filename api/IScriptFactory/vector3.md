# IScriptFactory.vector3

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Vector3d vector3()
Vector3d vector3(double x, double y, double z)
Vector3d vector3(Vector3d v)
```

Üç bileşenli `Vector3d` oluşturur ya da kopyalar. `replaceBlocks` ve `isPointInBounds` bu türü ister.

## Örnek

```javascript
var a = mappet.vector3(0, 60, 0);
var b = mappet.vector3(20, 70, 20);

b.sub(a); // b artık farkı tutar
print(b.x + ", " + b.y + ", " + b.z);
```
