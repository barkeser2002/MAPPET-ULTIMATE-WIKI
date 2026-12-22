# IScriptFactory.matrix3

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Matrix3d matrix3()
Matrix3d matrix3(Matrix3d m)
```

Birim 3x3 matris oluşturur ya da verilen matrisi kopyalar. Yön vektörlerini döndürmek için kullanılır.

## Örnek

```javascript
var yon = mappet.vector3(0, 0, 1);
var m = mappet.matrix3();

m.rotY(Math.PI / 2); // 90 derece
m.transform(yon);
print(yon.x + ", " + yon.z);
```
