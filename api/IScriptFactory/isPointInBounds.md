# IScriptFactory.isPointInBounds

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isPointInBounds(Object point, Object bound1, Object bound2)
```

Noktanın iki köşe arasındaki alanda olup olmadığını söyler. Üç parametre de aynı vektör türünde (`vector2`, `vector3` ya da `vector4`) olmalıdır; başka tür verilirse hata oluşur.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject().getPosition();
    var nokta = mappet.vector3(p.x, p.y, p.z);
    var icinde = mappet.isPointInBounds(nokta, mappet.vector3(0, 0, 0), mappet.vector3(50, 255, 50));

    c.getSubject().send(icinde ? "İçeride" : "Dışarıda");
}
```
