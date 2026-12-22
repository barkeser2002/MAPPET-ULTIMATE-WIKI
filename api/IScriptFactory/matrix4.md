# IScriptFactory.matrix4

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Matrix4d matrix4()
Matrix4d matrix4(Matrix4d m)
```

Birim 4x4 matris oluşturur ya da verilen matrisi kopyalar. Döndürme ve taşımayı tek matriste birleştirir.

`rotX`, `rotY` ve `rotZ` matrisi baştan yazar, önceki taşımayı siler; birleştirmek için ayrı matrisleri `mul` ile çarp.

## Örnek

```javascript
function main(c)
{
    var don = mappet.matrix4();
    var tasi = mappet.matrix4();

    don.rotY(Math.PI / 2);
    tasi.setTranslation(mappet.vector3(0, 0, 5));
    don.mul(tasi); // önce taşı, sonra döndür
    print(don);
}
```
