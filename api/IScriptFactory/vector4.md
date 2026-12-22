# IScriptFactory.vector4

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Vector4d vector4()
Vector4d vector4(double x, double y, double z, double w)
Vector4d vector4(Vector4d v)
```

Dört bileşenli `Vector4d` oluşturur ya da kopyalar. 4x4 matrisle dönüşüm yaparken kullanılır (konum için `w` 1 olmalı).

## Örnek

```javascript
var nokta = mappet.vector4(1, 0, 0, 1);
var m = mappet.matrix4();

m.rotY(Math.PI / 2);
m.transform(nokta);
print(nokta.x + ", " + nokta.z);
```
